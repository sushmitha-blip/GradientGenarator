// Style your elements here
import styled from 'styled-components'

export const GradientGeneratorContainer = styled.div`
  min-height: 100vh;
  padding: 40px;
  color: #ffffff;
  background-image: linear-gradient(${props => props.gradientValue});
  display: flex;
  flex-direction: column;
  align-items: center;
`
export const ResponsiveContainer = styled.div`
  min-height: 100vh;
  padding: 40px;
  color: #ffffff;
  width: 90%;
  max-width: 550px;
  @media screen and (min-width: 768px) {
    width: 85%;
    max-width: 1110px;
  }
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content:center;`

export const Heading = styled.h1`
  color: #ffffff;
  font-family: 'ROBOTO';
  font-weight: bold;
  text-align: center;
  margin-bottom: 20px;
  font-size: 28px;
  @media screen and (min-width: 768px) {
    font-size: 32px;
  }
`

export const DirectionsDescription = styled.p`
  font-size: 22px;
  color: #ededed;
  font-family: 'ROBOTO';
  font-weight: 500;
  margin-bottom: 16px 0 8px;
`

export const GradientDirectionsList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  padding: 0px;
  gap: 12px;
  margin-bottom: 20px;
  list-style-type: none;
  @media screen and (min-width: 768px) {
    width: 60%;
    max-width: 425px;
  }
`
export const ColorPickerDescription = styled.p`
  font-size: 22px;
  color: #ededed;
  font-family: 'ROBOTO';
  font-weight: 500;
`

export const GenerateButton = styled.button`
  padding: 10px;
  font-family: 'ROBOTO';
  background-color: #00c9b7;
  color: '#1e293b';
  border: 1px solid #ffffff;
  border-radius: 6px;
  font-weight: 600;
  outline: none;
  cursor: pointer;
  font-size: 14px;
  font-weight: 'bold';
`
export const ColorPickerContainer = styled.div`
  display: flex;
  min-width: 320px;
  justify-content: space-around;
`
export const CustomInputAndColorContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`
export const ColorValue = styled.p`
  margin-bottom: 20px;
  font-size: 14px;
  color: #ffffff;
  font-family: 'ROBOTO';
  font-weight: 500;
`
export const CustomInput = styled.input`
  width: 100px;
  height: 40px;
  border: none;
  border-radius: 10px;
  outline: none;
  background-color: transparent;
  cursor: pointer;
`
