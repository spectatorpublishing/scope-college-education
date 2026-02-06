import styled from 'styled-components';
import React, { useState, useEffect } from 'react';
import { articledata } from '../data/new_articles';

const ArticleWrapper = styled.div`
    padding-top:5vh;
    padding-bottom:5vh;
    padding-left: 10vw;
    padding-right: 10vw;
    color: white;
`;

const Title = styled.div`
    font-size: 5em;
    letter-spacing: 0.05em;
    text-align: center;
    word-wrap:break-word;
    font-family: 'Lora,serif';
    padding-bottom: 5rem;

    @media (max-width: 768px) {
        font-size: 2em;
    }
`;

const GridWrapper = styled.div`
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    grid-gap: 2rem;

    @media (max-width: 768px) {
        grid-template-columns: 1fr;
        width: 100%;
        box-sizing: border-box;
        padding: 0 5vw;
    }
`;

const ArticleCard = styled.div`
    background: rgba(255,255,255,0.03);
    padding: 0.5rem;
    border-radius: 8px;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    font-family: 'Lora,serif';
`;

const ArticleLink = styled.a`
    width: 100%;
    text-decoration: none;
    display: block;
`;

const ImageContainer = styled.div`
    position: relative;
    width: 100%;
    height: 200px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
`;

const ArticleImage = styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
`;

const Placeholder = styled.div`
    position: absolute;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: 1rem;
    background: rgba(255,255,255,0.04);
    color: #fff;
`;

const ArticleTitle = styled.div`
    position: absolute;
    font-size: 2.3rem;
    text-shadow: 5px 5px 2px black;
    color: white;
    z-index: 10;
    text-align: center;
    padding: 0 1rem;
    max-width: 90%;

    @media (max-width: 1324px) {
        font-size: 2rem;
    }

    @media (max-width: 768px) {
        font-size: 1.6rem;
    }
`;

const NewArticles = () => {
    const articles = Object.keys(articledata)
        .sort((a, b) => Number(a) - Number(b))
        .map((k) => articledata[k])
        .slice(0, 10);

    return (
        <ArticleWrapper>
            <Title>EXPLORE PIECES</Title>
            <GridWrapper>
                {articles.map((art, idx) => (
                    <ArticleCard key={idx}>
                        <ArticleLink href={art.article_link} target="_blank" rel="noopener noreferrer">
                            <ImageContainer>
                                {art.image_url ? (
                                    <ArticleImage src={art.image_url} alt={art.article_title} />
                                ) : (
                                    <Placeholder/>
                                )}
                                <ArticleTitle>{art.article_title}</ArticleTitle>
                            </ImageContainer>
                        </ArticleLink>
                    </ArticleCard>
                ))}
            </GridWrapper>
        </ArticleWrapper>
    );
};

export default NewArticles