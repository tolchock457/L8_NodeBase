async function fetchData(url) {
  const state = {
    data: [],
    isLoading: true,
    error: null,
  };

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP ошибка: ${response.status} ${response.statusText}`);
    }
    const json = await response.json();
    state.data = json;
    state.isLoading = false;
    state.error = null;
  } catch (err) {
    state.data = [];
    state.isLoading = false;
    state.error = err instanceof Error ? err : new Error(String(err));
  }

  return state;
}

module.exports = {
  fetchData,
};