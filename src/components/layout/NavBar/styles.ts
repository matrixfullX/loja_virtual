import styled from "styled-components"
import { colors } from "../../../globalstyles"

export const Container = styled.nav`
  padding-top: 20px;
  background-color: ${colors.allblack};
  height: 65px;
  border-bottom: 2px solid ${colors.white};
`

export const List = styled.ul`
  display: flex;
  list-style: none;
  background-color: ${colors.allblack};

  li {
    color: ${colors.white};
    background-color: ${colors.gray};
  }
`

export const Link = styled.a`
  text-decoration: none;
  font-size: 20px;
  padding: 8px 16px;
  background-color: ${colors.gray};
  color: ${colors.white};
  border-bottom: 1px solid ${colors.white};
`