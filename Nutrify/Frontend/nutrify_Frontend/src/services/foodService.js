import { apiRequest } from './apiClient';

/**
 * GET /foods
 * Returns all food documents in the database.
 */
export async function getAllFoods() {
  const data = await apiRequest('/foods', { method: 'GET' });
  return Array.isArray(data) ? data : [];
}

/**
 * GET /foods/:name
 * Searches foods by name (case-insensitive regex on backend).
 */
export async function searchFoodsByName(name) {
  const trimmed = name.trim();
  if (!trimmed) {
    return getAllFoods();
  }
  const encoded = encodeURIComponent(trimmed);
  const data = await apiRequest(`/foods/${encoded}`, { method: 'GET' });
  return Array.isArray(data) ? data : [];
}

/**
 * POST /add_food (Admin only)
 * Creates a new food document matching foodSchema.js.
 */
export async function addFood(foodPayload) {
  const data = await apiRequest('/add_food', {
    method: 'POST',
    body: foodPayload,
  });

  return {
    message:
      typeof data === 'string' ? data : data?.message || 'Food created',
  };
}
