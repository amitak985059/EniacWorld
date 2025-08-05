// Utility functions for authentication
export const clearStoredAuth = () => {
  localStorage.removeItem('token');
  console.log('Stored authentication cleared');
};

export const checkAuthStatus = () => {
  const token = localStorage.getItem('token');
  console.log('Token exists:', !!token);
  if (token) {
    console.log('Token length:', token.length);
    console.log('Token preview:', token.substring(0, 50) + '...');
  }
  return !!token;
};

// Add to window for easy access from browser console
if (typeof window !== 'undefined') {
  window.clearAuth = clearStoredAuth;
  window.checkAuth = checkAuthStatus;
} 