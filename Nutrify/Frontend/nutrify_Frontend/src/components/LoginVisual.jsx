import nutritionHero from '../assets/nutrition-hero.jpg';
import './LoginVisual.css';

/**
 * 3D nutrition-themed right panel featuring whole-food photography,
 * floating 3D nutrient orbs, and Z-elevated daily calorie & macro cards
 * synchronized with the page-wide 3D perspective stage.
 */
function LoginVisual() {
  return (
    <div className="nutrition-stage" aria-hidden="true">
      <div className="nutrition-visual">
        <div className="nutrition-visual__media-layer">
          <img
            src={nutritionHero}
            alt=""
            className="nutrition-visual__photo"
            loading="eager"
          />
          <div className="nutrition-visual__scrim" />
        </div>

        {/* 3D floating nutrient & energy spheres */}
        <div className="nutrition-orb nutrition-orb--lime" />
        <div className="nutrition-orb nutrition-orb--sage" />
        <div className="nutrition-orb nutrition-orb--citrus" />

        <div className="nutrition-visual__badge">
          <span className="nutrition-visual__badge-dot" />
          <span>Whole-Food Nutrition Tracking</span>
        </div>

        <div className="nutrition-visual__cards">
          <div className="nutrition-card nutrition-card--calories">
            <div className="nutrition-card__ring-wrap">
              <svg className="nutrition-card__ring" viewBox="0 0 56 56">
                <circle
                  className="nutrition-card__ring-track"
                  cx="28"
                  cy="28"
                  r="22"
                />
                <circle
                  className="nutrition-card__ring-fill"
                  cx="28"
                  cy="28"
                  r="22"
                />
              </svg>
              <span className="nutrition-card__ring-pct">74%</span>
            </div>
            <div className="nutrition-card__info">
              <span className="nutrition-card__eyebrow">Daily Calories</span>
              <strong className="nutrition-card__value">1,850 kcal</strong>
              <span className="nutrition-card__meta">Balanced daily target</span>
            </div>
          </div>

          <div className="nutrition-card nutrition-card--macros">
            <div className="nutrition-card__macros-head">
              <span className="nutrition-card__eyebrow">Daily Macros</span>
              <span className="nutrition-card__pill">On track</span>
            </div>

            <div className="macro-row">
              <div className="macro-row__labels">
                <span>Protein</span>
                <span>92g</span>
              </div>
              <div className="macro-row__bar">
                <div className="macro-row__fill macro-row__fill--protein" />
              </div>
            </div>

            <div className="macro-row">
              <div className="macro-row__labels">
                <span>Carbs</span>
                <span>185g</span>
              </div>
              <div className="macro-row__bar">
                <div className="macro-row__fill macro-row__fill--carbs" />
              </div>
            </div>

            <div className="macro-row">
              <div className="macro-row__labels">
                <span>Fats</span>
                <span>58g</span>
              </div>
              <div className="macro-row__bar">
                <div className="macro-row__fill macro-row__fill--fats" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginVisual;
