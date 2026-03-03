export const isTokenValid = (token) => {
  if (!token) return false
  
  try {
    const parts = token.split('.')
    if (parts.length !== 3) return false
    
    const payload = JSON.parse(atob(parts[1]))
    
    if (payload.exp) {
      const now = Math.floor(Date.now() / 1000)
      return payload.exp > now
    }
    
    return true
  } catch (error) {
    return false
  }
}
