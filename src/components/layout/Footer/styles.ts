import styled from 'styled-components'
import {colors} from '../../../globalstyles'

export const Container = styled.footer`
  background-color: #000;
  display: flex;
  justify-content: center;
  width: 100%;
  border-top: 2px solid ${colors.white};
  padding: 30px;

  p {
    text-align: center;
    background-color: #000;
    color: #fff;
    font-size: 16px;
    padding: 10px 0;
  }
`