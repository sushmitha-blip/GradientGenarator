import {Component} from 'react'

import GradientDirectionItem from '../GradientDirectionItem'

import {
  GradientGeneratorContainer,
  ResponsiveContainer,
  Heading,
  DirectionsDescription,
  GradientDirectionsList,
  ColorPickerDescription,
  ColorPickerContainer,
  CustomInputAndColorContainer,
  ColorValue,
  CustomInput,
  GenerateButton,
} from './styledComponents'

const gradientDirectionsList = [
  {directionId: 'TOP', value: 'top', displayText: 'Top'},
  {directionId: 'BOTTOM', value: 'bottom', displayText: 'Bottom'},
  {directionId: 'RIGHT', value: 'right', displayText: 'Right'},
  {directionId: 'LEFT', value: 'left', displayText: 'Left'},
]
// Write your code here
class GradientGenerator extends Component {
  state = {
    activeDirectionId: gradientDirectionsList[0].directionId,
    fromColor: '#8ae323',
    toColor: '#014f7b',
    gradientValue: `to ${gradientDirectionsList[0].directionId}, #8ae323, #014f7b`,
  }

  onChangeFromColor = event => {
    this.setState({
      fromColor: event.target.value,
    })
  }

  onChangeToColor = event => {
    this.setState({
      toColor: event.target.value,
    })
  }

  onClickDirection = direction => {
    this.setState({activeDirectionId: direction})
  }

  onGenerateGradient = () => {
    const {fromColor, toColor, activeDirectionId} = this.state
    this.setState({
      gradientValue: `to ${activeDirectionId}, ${fromColor}, ${toColor})`,
    })
  }

  render() {
    const {activeDirectionId, fromColor, toColor, gradientValue} = this.state
    return (
      <GradientGeneratorContainer
        data-testid="gradientGenerator"
        gradientValue={gradientValue}
      >
        <ResponsiveContainer>
          <Heading>Generate a CSS Color Gradient</Heading>
          <DirectionsDescription>Choose Direction</DirectionsDescription>
          <GradientDirectionsList>
            {gradientDirectionsList.map(eachItem => (
              <GradientDirectionItem
                key={eachItem.directionId}
                gradientDirectionDetails={eachItem}
                isActive={eachItem.directionId === activeDirectionId}
                onClickDirection={this.onClickDirection}
              />
            ))}
          </GradientDirectionsList>

          <ColorPickerDescription>Pick the Colors</ColorPickerDescription>
          <ColorPickerContainer>
            <CustomInputAndColorContainer>
              <ColorValue>{fromColor}</ColorValue>
              <CustomInput
                type="color"
                value={fromColor}
                onChange={this.onChangeFromColor}
              />
            </CustomInputAndColorContainer>
            <CustomInputAndColorContainer>
              <ColorValue>{toColor}</ColorValue>
              <CustomInput
                type="color"
                value={toColor}
                onChange={this.onChangeToColor}
              />
            </CustomInputAndColorContainer>
          </ColorPickerContainer>
          <GenerateButton
            type="button"
            onClick={this.onGenerateGradient}
          >
            Generate
          </GenerateButton>
        </ResponsiveContainer>
      </GradientGeneratorContainer>
    )
  }
}
export default GradientGenerator
