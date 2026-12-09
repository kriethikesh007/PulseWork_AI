import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import FoodDetailModal from '../components/FoodDetailModal';
import { useAuth } from '../context/AuthContext';
import { getAllFoods } from '../services/foodService';
import {
  getMyTracksByDate,
  getTodayIsoDate,
  summarizeTracks,
} from '../services/trackService';
import './AppPages.css';

function DashboardPage() {
  const { user } = useAuth();
  const todayIso = useMemo(() => getTodayIsoDate(), []);

  const userId = user?.id;
  const [tracks, setTracks] = useState([]);
  const [foods, setFoods] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedFood, setSelectedFood] = useState(null);
  const [reloadTick, setReloadTick] = useState(0);

  const loadDashboard = useCallback(() => {
    setIsLoading(true);
    setError('');
    setReloadTick((t) => t + 1);
  }, []);

  useEffect(() => {
    if (!userId) return;
    let active = true;

    Promise.all([getMyTracksByDate(userId, todayIso), getAllFoods()])
      .then(([todayTracks, allFoods]) => {
        if (!active) return;
        setTracks(todayTracks);
        setFoods(allFoods);
        setError('');
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || 'Failed to load your daily nutrition summary.');
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [userId, todayIso, reloadTick]);

  const foodMap = useMemo(
    () => new Map(foods.map((food) => [food._id, food])),
    [foods]
  );

  const summary = useMemo(
    () => summarizeTracks(tracks, foodMap),
    [tracks, foodMap]
  );

  return (
    <div>
      <div className="page-head">
        <div>
          <span className="page-head__eyebrow">Daily Overview &middot; {todayIso}</span>
          <h1 className="page-head__title">Today&apos;s Nutrition</h1>
          <p className="page-head__subtitle">
            Calculated directly from your logged food items for today.
          </p>
        </div>

        <Link to="/foods" className="page-btn">
          + Log Food
        </Link>
      </div>

      {isLoading ? (
        <div className="state-box">
          <p className="state-box__title">Loading today&apos;s nutrition...</p>
          <p className="state-box__desc">Fetching your tracking records and food catalog.</p>
        </div>
      ) : error ? (
        <div className="state-box state-box--error" role="alert">
          <p className="state-box__title">Could not load dashboard</p>
          <p className="state-box__desc">{error}</p>
          <button type="button" className="page-btn" onClick={loadDashboard}>
            Retry
          </button>
        </div>
      ) : (
        <>
          <section className="stats-grid" aria-label="Daily nutrition summary">
            <div className="stat-card stat-card--accent">
              <span className="stat-card__label">Calories</span>
              <strong className="stat-card__value">
                {summary.calories}
                <span className="stat-card__unit">kcal</span>
              </strong>
            </div>
            <div className="stat-card">
              <span className="stat-card__label">Protein</span>
              <strong className="stat-card__value">
                {summary.protein}
                <span className="stat-card__unit">g</span>
              </strong>
            </div>
            <div className="stat-card">
              <span className="stat-card__label">Carbs</span>
              <strong className="stat-card__value">
                {summary.carbs}
                <span className="stat-card__unit">g</span>
              </strong>
            </div>
            <div className="stat-card">
              <span className="stat-card__label">Fats</span>
              <strong className="stat-card__value">
                {summary.fats}
                <span className="stat-card__unit">g</span>
              </strong>
            </div>
            <div className="stat-card">
              <span className="stat-card__label">Fiber</span>
              <strong className="stat-card__value">
                {summary.fiber}
                <span className="stat-card__unit">g</span>
              </strong>
            </div>
          </section>

          <section className="panel" aria-label="Today's logged foods">
            <div className="panel__head">
              <h2 className="panel__title">
                Logged Today ({tracks.length})
              </h2>
              <Link to="/track" className="page-btn page-btn--secondary">
                View Full History
              </Link>
            </div>

            {tracks.length === 0 ? (
              <div className="state-box">
                <p className="state-box__title">No meals logged today yet</p>
                <p className="state-box__desc">
                  Browse the food catalog to log your first meal for today.
                </p>
                <Link to="/foods" className="page-btn">
                  Browse Foods
                </Link>
              </div>
            ) : (
              <div className="track-list">
                {tracks.map((track) => {
                  const food = foodMap.get(track.foodId);
                  const qty = Number(track.quantity) || 1;
                  return (
                    <div key={track._id} className="track-item">
                      <div className="track-item__main">
                        <span className="track-item__name">
                          {food ? food.name : 'Food item'}
                        </span>
                        <span className="track-item__meta">
                          {qty} serving{qty === 1 ? '' : 's'}
                          {food
                            ? ` (${food.servingSize * qty} ${food.servingUnit})`
                            : ''}
                          {' · '}
                          {track.date}
                        </span>
                      </div>

                      <div className="track-item__macros">
                        {food ? (
                          <>
                            <span className="macro-chip macro-chip--cal">
                              {Math.round(food.calories * qty)} kcal
                            </span>
                            <span className="macro-chip">
                              P: {(food.protein * qty).toFixed(1)}g
                            </span>
                            <span className="macro-chip">
                              C: {(food.carbs * qty).toFixed(1)}g
                            </span>
                            <span className="macro-chip">
                              F: {(food.fats * qty).toFixed(1)}g
                            </span>
                            <button
                              type="button"
                              className="page-btn page-btn--secondary"
                              onClick={() => setSelectedFood(food)}
                            >
                              Details
                            </button>
                          </>
                        ) : (
                          <span className="track-item__meta">ID: {track.foodId}</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </>
      )}

      {selectedFood && (
        <FoodDetailModal
          food={selectedFood}
          onClose={() => setSelectedFood(null)}
          onTracked={loadDashboard}
        />
      )}
    </div>
  );
}

export default DashboardPage;
