import React from 'react';
import styled from 'styled-components';

const LetterWrap = styled.div`
    padding-top:5vh;
    padding-bottom:5vh;
    padding-left: 10vw;
    padding-right: 10vw;
    color: white;
    
    @media (max-width: 768px) {
        padding-left:4%;
        padding-right:4%;
    }

`;

const Title = styled.div`
    font-size: 5em;
    letter-spacing: 0.05em;
    padding:1vh 0 1vh 0;
    word-wrap:break-word;
    font-family: 'Lora,serif';

    @media (max-width: 768px) {
        font-size: 2em;
    }

`;

const Body = styled.div`
    font-size: 1.5em; 
    color: white;
    word-wrap:break-word;
    width:100%;
    font-family: 'Lora,serif';
    @media (max-width: 768px) {
        font-size: 1em;
    }
`;

const LetterEditor = () => {
    return (
        <LetterWrap>
            <Title>LETTER FROM THE EDITOR</Title>
            <Body>
            <p>Dear reader,</p>

                <p>
                The last three years of Columbia’s history have been marked by an extraordinary pace of administrative turnover. Four presidents—Lee Bollinger, Minouche Shafik, Katrina Armstrong, and Claire Shipman—have assumed the fraught yet influential mantle, shaping University culture and policy with their singular approaches. Spectator Opinion contributors have chronicled the debates and milestones that accompanied each administration. “At the Helm” is a retrospective of such content, as written by past and present Columbians from four University presidencies. 
                </p>

                <p>
                In these articles on University presidents, contributors to Spectator’s opinion page have evaluated the effectiveness of these leaders and their own aspirations for University governance. A recurring question moors these pieces: how can University presidents balance their authority and vision with the priorities and agency of Columbia’s constituencies?
                </p>

                <p>
                This edition of the Scope begins with former University President Lee Bollinger’s tenure, spanning 2002 to 2023. Bollinger’s 21-year tenure was as much characterized by his staunch defense of free speech and efforts to grow the University’s endowment as it was by his polarizing push for the Manhattanville expansion and Columbia’s U.S. News and World Report scandal. Our retrospective, then, moves on to former University President Minouche Shafik’s comparatively brief tenure, a 13-month long period that saw significant controversy over Shafik’s challenges to shared University governance amid campus demonstrations over the war in Gaza and concurrent participation in U.S. congressional hearings. 
                </p>

                <p>
                Assuming the presidency in the wake of campus turmoil, Katrina Armstrong issued apologies to those hurt by arrests of pro-Palestinian protestors during Shafik’s presidency while redoubling efforts to combat antisemitism on campus. The final month of Armstrong’s presidency saw the first round of Donald Trump’s federal funding cuts to Columbia. Columbia’s acting University President Claire Shipman then assumed the role, taking on responsibility for the Trump administration’s repeated attacks on the University and stewarding a presidency defined by the unilateral decision-making of the board of trustees and senior administration. 
                </p>

                <p>
                In this edition of the Scope, I, along with Spectator’s editorial board, seek to offer a variety of viewpoints on the ways that Columbia’s presidents impact the communities they serve. Though Spectator’s editorial board has always endeavored to give campus discourse its full shape and weight, the Scope, like the broader archive, is a necessarily incomplete form. Take these lacunae as an invitation to probe more documentation and dialogue with other Columbians independently. As we near the semester’s end and anticipate the arrival of a new president this coming January, we hope this Scope contextualizes Columbia’s leadership and encourages readers to interrogate their role in shaping future conversations on University governance.
                </p>

                <p>
                Uniquely, this Scope serves as a companion piece to Opinion’s podcast episode, “In Search of Effective Leadership.” I intend for the archival context in the Scope to both elucidate and enrich our editorial board’s perspectives on the future of Columbia’s leadership. 
                </p>

                <p>Sincerely,</p>

                <p>Su Ertekin-Taner</p>

                <p>Deputy Projects Editor</p>

            </Body>
        </LetterWrap>
    );
};

export default LetterEditor;