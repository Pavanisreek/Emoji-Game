/* 
Quick Tip 

- Use the below function in the EmojiGame Component to shuffle the emojisList every time when an emoji is clicked.

const shuffledEmojisList = () => {
  const {emojisList} = this.props
  return emojisList.sort(() => Math.random() - 0.5)
}

*/

// Write your code here.
import {Component} from 'react'

import './index.css'

import EmojiCard from '../EmojiCard'
import NavBar from '../NavBar'
import WinOrLoseCard from '../WinOrLoseCard'

class EmojiGame extends Component {
  state = {emojiList: [], isGameInProgress: true, topScore: 0}

  resetGame = () => {
    this.setState(prevState => {
      const currentScore = prevState.emojiList.length
      const updatedTopScore =
        currentScore > prevState.topScore ? currentScore : prevState.topScore

      return {emojiList: [], isGameInProgress: true, topScore: updatedTopScore}
    })
  }

  renderScoreCard = () => {
    const {emojisList} = this.props
    const {emojiList} = this.state
    const isWon = emojiList.length === emojisList.length

    return (
      <WinOrLoseCard
        isWon={isWon}
        score={emojiList.length}
        onClickPlayAgain={this.resetGame}
      />
    )
  }

  finishGame = currentScore => {
    const {topScore} = this.state
    let latestScore = topScore

    if (currentScore > topScore) {
      latestScore = currentScore
    }

    this.setState({topScore: latestScore, isGameInProgress: false})
  }

  clickEmoji = id => {
    const {emojisList} = this.props
    const {emojiList} = this.state
    const isEmoji = emojiList.includes(id)
    const emojiLength = emojiList.length

    if (isEmoji) {
      this.finishGame(emojiLength)
    } else {
      if (emojisList.length - 1 === emojiLength) {
        this.finishGame(emojiLength)
      }
      this.setState(e => ({emojiList: [...e.emojiList, id]}))
    }
  }

  getSuffledGameList = () => {
    const {emojisList} = this.props
    return emojisList.sort(() => Math.random() - 0.5)
  }

  renderGame = () => {
    const suffledGameList = this.getSuffledGameList()

    return (
      <ul className="ulCon">
        {suffledGameList.map(e => (
          <EmojiCard key={e.id} emojiDetails={e} clickEmoji={this.clickEmoji} />
        ))}
      </ul>
    )
  }

  render() {
    const {isGameInProgress, emojiList, topScore} = this.state
    return (
      <div className="con">
        <NavBar
          currentScore={emojiList.length}
          isGameInProgress={isGameInProgress}
          topScore={topScore}
        />
        <div className="con1">
          {isGameInProgress ? this.renderGame() : this.renderScoreCard()}
        </div>
      </div>
    )
  }
}

export default EmojiGame
