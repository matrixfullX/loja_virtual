import styled from 'styled-components'
import { colors } from '../../../globalstyles'

export const Container = styled.header`
  padding: 10px 10px;
  background-color: ${colors.allblack};
  border-bottom: 2px solid ${colors.white};
`

export const ContainerItem = styled.div`
  display: flex;
  max-width: 1024px;
  width: 100%;
  background-color: ${colors.allblack};
`

export const Logo = styled.img`
  background-color: ${colors.allblack};
  height: 70px;
  width: 70px;
  margin: 10px;
`

export const NomeMarca = styled.h2`
  display: flex;
  align-items: center;
  margin-left: 20px;
  color: #fff;
  background-color: #000;
`