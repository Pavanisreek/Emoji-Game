// Write your code here.
import './index.css'

const LOSE_IMAGE = 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'
const WON_IMAGE = 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'

const WinOrLoseCard = props => {
  const {isWon, onClickPlayAgain, score} = props

  const imageUrrl = isWon ? WON_IMAGE : LOSE_IMAGE
  const gameStatus = isWon ? 'You Won' : 'You Lose'
  const scoreBoard = isWon ? 'Best Score' : 'Score'

  return (
    <div className="konn">
      <div className="konn1">
        <h1 className="hh">{gameStatus}</h1>
        <p className="pp">{scoreBoard}</p>
        <p className="pp1">{score}/12</p>
        <button className="butt" type="button" onClick={onClickPlayAgain}>
          Play Again
        </button>
      </div>
      <div className="konn2">
        <img src={imageUrrl} alt="win or lose" className="img1" />
      </div>
    </div>
  )
}

export default WinOrLoseCard
