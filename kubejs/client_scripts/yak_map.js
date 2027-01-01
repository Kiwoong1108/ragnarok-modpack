// 야크 마생서버 - 서버가 보낸 위치를 Xaero's Minimap에 바로 찍기
// 실패하면 답을 보내지 않고, 그러면 서버가 채팅에 [추가] 버튼으로 다시 보냅니다.
NetworkEvents.dataReceived('yak_ping', event => {
  try {
    let d = event.data
    let Modules = Java.loadClass('xaero.hud.minimap.BuiltInHudModules')
    let Waypoint = Java.loadClass('xaero.common.minimap.waypoints.Waypoint')
    let Color = Java.loadClass('xaero.hud.minimap.waypoint.WaypointColor')
    let session = Modules.MINIMAP.getCurrentSession()
    let world = session.getWorldManager().getAutoWorld()
    if (world == null) return
    let name = String(d.getString('name'))
    let x = d.getInt('x'), y = d.getInt('y'), z = d.getInt('z')
    let set = world.getCurrentWaypointSet()
    let same = false
    set.getWaypoints().forEach(w => { if (w.getX() === x && w.getZ() === z && String(w.getName()) === name) same = true })
    if (!same) {
      set.add(new Waypoint(x, y, z, name, name.slice(0, 1), Color.fromIndex(d.getInt('color'))))
      session.getWorldManagerIO().saveWorld(world)
    }
    event.player.sendData('yak_ping_ok', { id: d.getInt('id') })
  } catch (e) {
    console.warn(`[yak_map] 지도에 바로 찍지 못함 (채팅 버튼으로 대신): ${e}`)
  }
})
