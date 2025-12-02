// Write your code here.
import './index.css'

const NavBar = props => {
  const {topScore, isGameInProgress, currentScore} = props

  return (
    <nav className="kon">
      <div className="kon1">
        <div className="kon11">
          <img
            className="emoji-logo"
            src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png"
            alt="emoji logo"
          />
          <h1 className="head">Emoji Game</h1>
        </div>
        {isGameInProgress && (
          <div className="kon2">
            <p className="p1">Score: {currentScore}</p>
            <p className="p1">Top Score: {topScore}</p>
          </div>
        )}
      </div>
    </nav>
  )
}

export default NavBar
