// Write your code here
import {DirectionButton, ListItem} from './styledComponents'

const GradientDirectionItem = props => {
  const {gradientDirectionDetails, isActive, onClickDirection} = props
  const {directionId, displayText} = gradientDirectionDetails

  const handleClick = () => {
    onClickDirection(directionId)
  }

  return (
    <ListItem>
      <DirectionButton type="button" isActive={isActive} onClick={handleClick}>
        {displayText}
      </DirectionButton>
    </ListItem>
  )
}
export default GradientDirectionItem
