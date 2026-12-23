import { useState } from 'react'
import { useSettings } from '../context/Settings'

// Paste your repository link here
const GITHUB_URL = ''

// Add screenshots here. Put files in public/pantry/ and write e.g. '/pantry/home.png'
const CARDS = [
  { title: 'Lemon chickpea bowl', meta: 'Lunch, vegetarian', text: 'Recipes, pantry and plans in one place.', img: '' },
  { title: 'My meal plan', meta: 'Choose a meal for today', text: 'Choose meals by day and build a shopping list from the plan.', img: '' },
  { title: 'Pantry', meta: 'See what is ready to use', text: 'Track pantry items and see recipes that match.', img: '' },
]

// Add, remove or reorder freely
const SCREENS = [
  { caption: 'Cookbook', img: '' },
  { caption: 'Recipe', img: '' },
  { caption: 'Meal plan', img: '' },
  { caption: 'Pantry', img: '' },
]

function Shot({ img, caption }) {
  return (
    <figure className="shot">
      <div>{img ? <img src={img} alt={`${caption} screen in Pantry & Plate`} /> : 'Screenshot coming soon'}</div>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

export default function PantryPlate() {
  const { tr } = useSettings()
  const [front, setFront] = useState(0)

  return (
    <article id="pantry-plate" className="pg on">
      <div className="ph">
        <div className="w">
          <div>
            <p className="tag">PRODUCT DESIGN · MOBILE DEVELOPMENT · 2026</p>
            <h1>{tr('PantryPlate')}</h1>
            <p className="lead">
              {tr('Ever had a long day after work just to come home and wonder what to cook, just to default to ordering online? PantryPlate aims to help in the inconvenience of life, by allowing the user to save ideas, change recipes, and make use of what is already in the kitchen.')}
              <br /><br />
              {tr('Built as an offline-first .NET MAUI app, Pantry & Plate keeps recipes at the center and nutrition tracking available when it is useful.')}
            </p>
          </div>
          <div>
            <div className="stack">
              {CARDS.map((c, i) => (
                <button
                  type="button"
                  key={c.title}
                  className="rc"
                  data-pos={(i - front + CARDS.length) % CARDS.length}
                  aria-pressed={i === front}
                  onClick={() => setFront(i === front ? (i + 1) % CARDS.length : i)}
                >
                  <b>{c.title}</b>
                  <small>{c.meta}</small>
                  {c.img ? <img src={c.img} alt={`${c.title} screen`} /> : <span>{c.text}</span>}
                </button>
              ))}
            </div>
            <p className="hint">Click a card to swap it</p>
          </div>
        </div>
      </div>

      <section className="sec">
        <div className="w scraps">
          <p>{tr('We look and find for our recipes in a lot of places, like websites, photos, messages, or even handwritten notes.')}</p>
          <p>{tr('I wanted to be able to find all my recipes in one place, and to make a recipe my own over time.')}</p>
        </div>
      </section>

      <section className="sec">
        <div className="w">
          <h2 className="lbl">{tr('The experience')}</h2>
          <div className="box">
            <div><b>A personal cookbook</b><p>Create, edit, tag, search and save recipes with photos and notes.</p></div>
            <div><b>Plan around real life</b><p>Choose meals by day and build a shopping list from the plan.</p></div>
            <div><b>Use what you have</b><p>Track pantry items and optional dates; see recipes that match ingredients on hand.</p></div>
            <div><b>Bring recipes in</b><p>Import TXT, CSV or supported recipe pages, then review before saving.</p></div>
            <div><b>Keep control of data</b><p>Use the cookbook without a cloud account and export a local backup.</p></div>
          </div>
        </div>
      </section>

      <section className="sec screens">
        <div className="w">
          <h2 className="lbl">Inside the app</h2>
          <div className="shelf">
            {SCREENS.map((s) => <Shot key={s.caption} {...s} />)}
          </div>
        </div>
      </section>

      <section className="cloth">
        <div className="w">
          <div className="plate">
            <p className="wide">{tr('Since the recipe is the starting point, everything else should help me cook it.')}</p>
            <p>I kept food and recipes in the main screen and moved nutrition and diary features to support navigation. Local storage makes the experience available without a connection, with the exception of website import.</p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="w sp">
          <h2 className="lbl">{tr('From idea to a test build')}</h2>
          <ol className="method">
            <li><b>Explore</b>Started with a "kitchen-companion" idea, as well as visual references for home, planning, groceries and recipe discovery.</li>
            <li><b>Build and simplify</b>Iterated on a C#/.NET MAUI prototype, then moved away from account and community features toward an offline-first personal cookbook.</li>
            <li><b>Debug and share</b>Worked through build, navigation, import and Android signing issues. A signed APK is now with family and friends for early testing!</li>
          </ol>
        </div>
      </section>

      <section className="sec next">
        <div className="w sp">
          <h2 className="lbl">{tr('What comes next')}</h2>
          <div className="list">
            <p>Listen to testers, make the everyday flows more dependable, and verify backup and restore.</p>
            <p className="fine">Android testing is in progress and iOS is a project target. Accessibility checks, notification reliability and usability findings are things to do; I will add real screenshots and outcomes as they become available.</p>
            {GITHUB_URL
              ? <a className="gh" href={GITHUB_URL} target="_blank" rel="noreferrer">View the code on GitHub</a>
              : <span className="gh soon">GitHub link coming soon</span>}
          </div>
        </div>
      </section>
    </article>
  )
}
