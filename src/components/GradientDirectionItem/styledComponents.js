// Style your elements here
import styled from 'styled-components/macro'

export const ListItem = styled.li`
  width:49%;
  list-style-types: none;
  @media screen and (min-width: 768px) {
    width: 24%;
  }
`
export const DirectionButton = styled.button`
  text-align: center;
  background-color: #ffffff;
  color: ${props => (props.isActive ? '#334155' : '#1e293b')};
  border-radius: 6px;
  opacity: ${props => (props.isActive ? 1 : 0.5)};
  border: none;
  width: 100%;
  font-size:14px;
  padding-left: 24px;
  padding-right: 24px;
  padding-top: 12px;
  padding-bottom: 12px;
  font-family: 'ROBOTO';
  background-color: #00c9b7;
  color: '#1e293b';
  font-weight: 600;
  outline: none;
  cursor: pointer;
`
