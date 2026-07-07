import styled from "styled-components"
import { colors } from "../../../globalstyles"

export const Card = styled.div`
  padding: 10px;
  background-color: ${colors.allblack};

  h3 {
    padding: 8px;
    font-size: 22px;
    background-color: ${colors.allblack};
  }

  p {
    padding: 8px;
    background-color: ${colors.allblack};
  }
`

export const Imagem = styled.img`
  display: flex;
  height: 250px;
  width: 100%;
`

export const Link = styled.a`
  display: flex;
  justify-content: center;
  background-color: ${colors.gray};
  padding: 8px 0;
  font-weight: bold;
  border-bottom: 1px solid ${colors.white};
  cursor: pointer;
`