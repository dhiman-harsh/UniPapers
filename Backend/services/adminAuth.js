const sessionIdToUserMap = new Map()

export const setSessionId = (sessionId, data) => {
    sessionIdToUserMap.set(sessionId, data)
}

export const getSessionId = (sessionId) => {
    return sessionIdToUserMap.get(sessionId)
}