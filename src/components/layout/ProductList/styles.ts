import styled from 'styled-components'
import { colors } from "../../../globalstyles"

export const Container = styled.section`
  display: flex;
  margin: 40px 0;
`

export const List = styled.ul`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  gap: 10px;
  width: 100%;
  list-style: none;
  color: ${colors.white};
  
  li {
    display: flex;
    margin-bottom: 20px;
  }
`