export const USER_STORAGE_KEY = 'agri_user'

function canUseStorage() {
  return typeof localStorage !== 'undefined'
}

export function getStoredUser() {
  if (!canUseStorage()) return null
  try {
    return JSON.parse(localStorage.getItem(USER_STORAGE_KEY) || 'null')
  } catch {
    return null
  }
}

export function setStoredUser(user) {
  if (canUseStorage()) {
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user))
  }
}

export function clearStoredUser() {
  if (canUseStorage()) {
    localStorage.removeItem(USER_STORAGE_KEY)
  }
}

