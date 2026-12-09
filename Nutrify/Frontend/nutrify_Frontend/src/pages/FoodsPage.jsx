import { useCallback, useEffect, useMemo, useState } from 'react';
import AddFoodModal from '../components/AddFoodModal';
import FoodDetailModal from '../components/FoodDetailModal';
import { useAuth } from '../context/AuthContext';
import { getAllFoods, searchFoodsByName } from '../services/foodService';
import './AppPages.css';

function FoodCard({ food, onSelect }) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="food-card">
      <div className="food-card__media">
        {!imgError && food.image ? (
          <img
            src={food.image}
            alt={food.name}
            className="food-card__img"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="food-card__fallback" aria-hidden="true">
            {food.name?.slice(0, 2).toUpperCase()}
          </div>
        )}
        <span
          className={`food-card__type${
            food.foodType === 'Non-Vegetarian' ? ' food-card__type--nonveg' : ''
          }`}
        >
          {food.foodType}
        </span>
      </div>

      <div className="food-card__body">
        <span className="food-card__category">{food.category}</span>
        <h2 className="food-card__title">{food.name}</h2>
        <span className="food-card__serving">
          Per {food.servingSize} {food.servingUnit}
        </span>

        <div className="food-card__macros">
          <div className="food-card__macro">
            <span>Cal</span>
            <strong>{food.calories}</strong>
          </div>
          <div className="food-card__macro">
            <span>Protein</span>
            <strong>{food.protein}g</strong>
          </div>
          <div className="food-card__macro">
            <span>Carbs</span>
            <strong>{food.carbs}g</strong>
          </div>
          <div className="food-card__macro">
            <span>Fats</span>
            <strong>{food.fats}g</strong>
          </div>
        </div>

        <button
          type="button"
          className="food-card__btn"
          onClick={() => onSelect(food)}
        >
          View Nutrition &amp; Track
        </button>
      </div>
    </article>
  );
}

function FoodsPage() {
  const { user } = useAuth();
  const [foods, setFoods] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedFood, setSelectedFood] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const [reloadTick, setReloadTick] = useState(0);

  const loadAllFoods = useCallback(() => {
    setIsLoading(true);
    setError('');
    setReloadTick((t) => t + 1);
  }, []);

  useEffect(() => {
    let active = true;

    getAllFoods()
      .then((data) => {
        if (!active) return;
        setFoods(data);
        setError('');
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || 'Failed to load foods.');
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [reloadTick]);

  const handleSearch = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      const data = await searchFoodsByName(searchQuery);
      setFoods(data);
    } catch (err) {
      setError(err.message || 'Failed to search foods.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetSearch = () => {
    setSearchQuery('');
    setTypeFilter('All');
    loadAllFoods();
  };

  const filteredFoods = useMemo(() => {
    if (typeFilter === 'All') return foods;
    return foods.filter((f) => f.foodType === typeFilter);
  }, [foods, typeFilter]);

  return (
    <div>
      <div className="page-head">
        <div>
          <span className="page-head__eyebrow">Food Database</span>
          <h1 className="page-head__title">Explore Foods</h1>
          <p className="page-head__subtitle">
            Search foods, inspect full macro &amp; micronutrient profiles, and log meals.
          </p>
        </div>

        {user?.role === 'admin' && (
          <button
            type="button"
            className="page-btn"
            onClick={() => setShowAddModal(true)}
          >
            + Add New Food
          </button>
        )}
      </div>

      <div className="foods-toolbar">
        <form className="foods-search" onSubmit={handleSearch}>
          <input
            type="search"
            className="foods-search__input"
            placeholder="Search foods by name (e.g. Oats, Apple, Paneer)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search foods by name"
          />
          <button type="submit" className="page-btn">
            Search
          </button>
          {searchQuery && (
            <button
              type="button"
              className="page-btn page-btn--secondary"
              onClick={handleResetSearch}
            >
              Clear
            </button>
          )}
        </form>

        <div className="filter-pills" role="group" aria-label="Filter by food type">
          {['All', 'Vegetarian', 'Non-Vegetarian'].map((type) => (
            <button
              key={type}
              type="button"
              className={`filter-pill${
                typeFilter === type ? ' filter-pill--active' : ''
              }`}
              onClick={() => setTypeFilter(type)}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="state-box">
          <p className="state-box__title">Loading foods...</p>
          <p className="state-box__desc">Retrieving food records from the Nutrify database.</p>
        </div>
      ) : error ? (
        <div className="state-box state-box--error" role="alert">
          <p className="state-box__title">Unable to load foods</p>
          <p className="state-box__desc">{error}</p>
          <button type="button" className="page-btn" onClick={loadAllFoods}>
            Retry
          </button>
        </div>
      ) : filteredFoods.length === 0 ? (
        <div className="state-box">
          <p className="state-box__title">No matching foods found</p>
          <p className="state-box__desc">
            Try a different search term or reset your filters.
          </p>
          <button
            type="button"
            className="page-btn page-btn--secondary"
            onClick={handleResetSearch}
          >
            Show All Foods
          </button>
        </div>
      ) : (
        <div className="foods-grid">
          {filteredFoods.map((food) => (
            <FoodCard key={food._id} food={food} onSelect={setSelectedFood} />
          ))}
        </div>
      )}

      {selectedFood && (
        <FoodDetailModal
          food={selectedFood}
          onClose={() => setSelectedFood(null)}
        />
      )}

      {showAddModal && (
        <AddFoodModal
          onClose={() => setShowAddModal(false)}
          onCreated={loadAllFoods}
        />
      )}
    </div>
  );
}

export default FoodsPage;
