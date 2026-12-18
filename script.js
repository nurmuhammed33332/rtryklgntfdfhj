const loadButton = document.querySelector('#loadButton');
const statusMessage = document.querySelector('#status');
const recipesContainer = document.querySelector('#recipes');

async function loadRecipes() {
  loadButton.disabled = true;
  statusMessage.textContent = 'Загрузка...';
  statusMessage.classList.remove('error');
  recipesContainer.replaceChildren();

  try {
    const response = await fetch('https://dummyjson.com/recipes');
    if (!response.ok) {
      throw new Error(`Не удалось загрузить рецепты (ошибка ${response.status}).`);
    }

    const data = await response.json();
    const recipes = data.recipes;
    if (!Array.isArray(recipes)) {
      throw new Error('Сервер вернул данные в неожиданном формате.');
    }

    const cards = recipes.map((recipe) => createRecipeCard(recipe));
    recipesContainer.replaceChildren(...cards);
    statusMessage.textContent = recipes.length
      ? `Загружено рецептов: ${recipes.length}`
      : 'Рецепты не найдены.';
  } catch (error) {
    console.error('Ошибка при загрузке рецептов:', error);
    statusMessage.textContent = error instanceof TypeError
      ? 'Не удалось подключиться к серверу. Проверьте интернет и попробуйте ещё раз.'
      : (error.message || 'Произошла ошибка при загрузке рецептов.');
    statusMessage.classList.add('error');
  } finally {
    loadButton.disabled = false;
  }
}

function createRecipeCard(recipe) {
  const card = document.createElement('article');
  card.className = 'recipe-card';

  const image = document.createElement('img');
  image.className = 'recipe-image';
  image.src = recipe.image;
  image.alt = recipe.name ? `Блюдо: ${recipe.name}` : 'Фотография блюда';
  image.loading = 'lazy';

  const info = document.createElement('div');
  info.className = 'recipe-info';

  const title = document.createElement('h2');
  title.className = 'recipe-title';
  title.textContent = recipe.name || 'Рецепт';

  const meta = document.createElement('div');
  meta.className = 'recipe-meta';

  const rating = document.createElement('span');
  rating.className = 'meta-pill rating';
  rating.textContent = `★ ${Number(recipe.rating).toFixed(1)}`;

  const cookTime = document.createElement('span');
  cookTime.className = 'meta-pill';
  cookTime.textContent = `⏱ ${recipe.cookTimeMinutes} мин.`;

  meta.append(rating, cookTime);
  info.append(title, meta);
  card.append(image, info);
  return card;
}

loadButton.addEventListener('click', loadRecipes);
