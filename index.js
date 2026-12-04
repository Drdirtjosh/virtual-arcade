// Not Your Mother's Arcade — Live WebSocket Multiplayer Server (Cloudflare Worker + Durable Object)
// Supports 5-25+ players per room, Public or 4-letter Room Codes, 3D avatars/outfits, chat bubbles & Phase 2 game relay!

const MAX_PLAYERS = 25;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: cors });
    }

    // Simple health check so you can open the URL in a browser to confirm it's live
    if (url.pathname === "/" || url.pathname === "/health") {
      return new Response(
        JSON.stringify({ ok: true, service: "Not Your Mother's Arcade Multiplayer", maxPlayersPerRoom: MAX_PLAYERS }),
        { headers: { "Content-Type": "application/json", ...cors } }
      );
    }

    if (url.pathname === "/ws") {
      const rawRoom = (url.searchParams.get("room") || "PUBLIC").toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 12) || "PUBLIC";
      const id = env.ARCADE_ROOM.idFromName(rawRoom);
      const stub = env.ARCADE_ROOM.get(id);
      return stub.fetch(request);
    }

    return new Response("Not Found", { status: 404, headers: cors });
  }
};

export class ArcadeRoom {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
    this.players = new Map(); // playerId -> state object
  }

  async fetch(request) {
    if (request.headers.get("Upgrade") !== "websocket") {
      return new Response("Expected WebSocket", { status: 426 });
    }

    const activeSockets = this.ctx.getWebSockets();
    if (activeSockets.length >= MAX_PLAYERS) {
      return new Response("Room is full (25 players max)", { status: 429 });
    }

    const url = new URL(request.url);
    const roomCode = (url.searchParams.get("room") || "PUBLIC").toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 12) || "PUBLIC";
    const playerId = crypto.randomUUID().slice(0, 8);

    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);

    const initialState = {
      id: playerId,
      name: "Player",
      room: "lobby",
      x: 0,
      y: 0,
      z: 5,
      yaw: 0,
      gear: [],
      shirt: "#2563eb",
      status: "",
      chat: "",
      chatAt: 0,
      waveAt: 0
    };

    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({ id: playerId, roomCode });
    this.players.set(playerId, initialState);

    // Send welcome packet with player's ID and full snapshot of everyone currently in this room
    const snapshot = [];
    for (const ws of this.ctx.getWebSockets()) {
      const att = ws.deserializeAttachment();
      if (!att || att.id === playerId) continue;
      const st = this.players.get(att.id);
      if (st) snapshot.push(st);
    }

    server.send(JSON.stringify({
      type: "welcome",
      id: playerId,
      roomCode,
      players: snapshot
    }));

    this.broadcast({ type: "join", player: initialState }, playerId);

    return new Response(null, { status: 101, webSocket: client });
  }

  webSocketMessage(ws, rawMessage) {
    const att = ws.deserializeAttachment();
    if (!att) return;
    const playerId = att.id;

    let msg;
    try {
      msg = JSON.parse(typeof rawMessage === "string" ? rawMessage : new TextDecoder().decode(rawMessage));
    } catch {
      return;
    }

    let st = this.players.get(playerId);
    if (!st) {
      st = { id: playerId, name: "Player", room: "lobby", x: 0, y: 0, z: 5, yaw: 0, gear: [], shirt: "#2563eb", status: "" };
      this.players.set(playerId, st);
    }

    if (msg.type === "ping") {
      ws.send(JSON.stringify({ type: "pong", t: msg.t || Date.now() }));
      return;
    }

    if (msg.type === "hello") {
      if (typeof msg.name === "string") st.name = msg.name.trim().slice(0, 16) || "Player";
      if (typeof msg.room === "string") st.room = msg.room.slice(0, 24);
      if (Array.isArray(msg.gear)) st.gear = msg.gear.slice(0, 12);
      if (typeof msg.shirt === "string") st.shirt = msg.shirt.slice(0, 16);
      if (typeof msg.status === "string") st.status = msg.status.slice(0, 32);
      this.broadcast({ type: "profile", player: st }, playerId);
      return;
    }

    if (msg.type === "move") {
      if (typeof msg.room === "string") st.room = msg.room.slice(0, 24);
      if (typeof msg.x === "number") st.x = Math.round(msg.x * 100) / 100;
      if (typeof msg.y === "number") st.y = Math.round(msg.y * 100) / 100;
      if (typeof msg.z === "number") st.z = Math.round(msg.z * 100) / 100;
      if (typeof msg.yaw === "number") st.yaw = Math.round(msg.yaw * 1000) / 1000;
      if (typeof msg.status === "string") st.status = msg.status.slice(0, 32);
      this.broadcast({
        type: "move",
        id: playerId,
        room: st.room,
        x: st.x,
        y: st.y,
        z: st.z,
        yaw: st.yaw,
        status: st.status
      }, playerId);
      return;
    }

    if (msg.type === "chat") {
      const text = typeof msg.text === "string" ? msg.text.trim().slice(0, 60) : "";
      if (!text) return;
      st.chat = text;
      st.chatAt = Date.now();
      this.broadcast({ type: "chat", id: playerId, name: st.name, room: st.room, text }, null);
      return;
    }

    if (msg.type === "wave") {
      st.waveAt = Date.now();
      this.broadcast({ type: "wave", id: playerId, room: st.room }, playerId);
      return;
    }

    // Phase 2 ready: direct relay for head-to-head phone-to-phone minigames (Pong, Bumper Cars, Go-Karts, Laser Tag)
    if (msg.type === "game_msg") {
      this.broadcast({ type: "game_msg", from: playerId, matchId: msg.matchId || "", payload: msg.payload || null }, playerId);
    }
  }

  webSocketClose(ws) {
    this.handleDisconnect(ws);
  }

  webSocketError(ws) {
    this.handleDisconnect(ws);
  }

  handleDisconnect(ws) {
    const att = ws.deserializeAttachment();
    if (!att) return;
    this.players.delete(att.id);
    this.broadcast({ type: "leave", id: att.id }, att.id);
  }

  broadcast(payload, excludeId) {
    const data = JSON.stringify(payload);
    for (const ws of this.ctx.getWebSockets()) {
      const att = ws.deserializeAttachment();
      if (excludeId && att && att.id === excludeId) continue;
      try {
        ws.send(data);
      } catch {
        // Ignore broken sockets; webSocketClose cleans them up
      }
    }
  }
}
