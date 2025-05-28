import React from 'react';
import { href, Link } from 'react-router';
import styled from 'styled-components';

const HomePageBtn = ({ hrefTo = "/", text = "Button", variant }) => {
  return (
    <StyledWrapper>
      <Link to={hrefTo} className={`${variant} btn_link`}>
        <span>{text}</span>
      </Link>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  .btn_link {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: 5px;
    background: #0e7eff;
    font-family: "Inter", sans-serif;
    box-shadow: 0px 6px 24px 0px rgba(0, 0, 0, 0.2);
    overflow: hidden;
    cursor: pointer;
    border: none;
  }

  .btn_link:after {
    content: " ";
    width: 0%;
    height: 100%;
    background: #1e6dc7;
    position: absolute;
    transition: all 0.2s ease-in-out;
    right: 0;
  }

  .btn_link:hover::after {
    right: auto;
    left: 0;
    width: 100%;
  }

  .btn_link:active span {
    background: #125baf;
  }

  .btn_link span {
    text-align: center;
    text-decoration: none;
    width: 100%;
    padding: 12px 28px;
    color: #fff;
    font-size: 1rem;
    font-weight: 700;
    letter-spacing: 0.06em;
    z-index: 20;
    transition: all 0.1s ease-in-out;
  }

  .btn_link:hover span {
    color: #fff;
  }`;

export default HomePageBtn;