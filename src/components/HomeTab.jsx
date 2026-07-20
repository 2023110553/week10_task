import styled from 'styled-components';

const HomeWrapper = styled.div `
    display: flex;
    align-items: center;
    position: relative;
    width: 100%;
    justify-content: space-between;
    padding-top: 12px;
    padding-bottom: 12px;
    margin: 0 auto;
    @media screen and (max-width: 1056px) {
        padding-left: 16px;
        padding-right: 16px;
    }
`;

const HomeTabLeft = styled.div`
    justify-content: flex-start;
    height: 48px;
    user-select: none;
    display: flex;
    align-items: center;
    position: relative;
`;

const HomeTabView = styled.div`
    position: relative;
    display: flex;
    align-items: center;
    height: 24px;
`;

const HomTabActive = styled.div`
    color: ${(props) => (props.active ? '#212529' : '#868e96')};
    font-weight: ${(props) => (props.active ? '700' : '400')};
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    text-decoration: none;
    white-space: nowrap;
    width: 100px;
    height: 24px;
    flex-shrink: 0;
    cursor: pointer;
    @media screen and (max-width: 768px) {
            width: 80px;
        }
    svg{
    width: 1em;  
    height: 1em;
    font-size: 24px;
    margin-right: 8px;
    stroke: currentcolor; 
    fill: currentColor;
    @media screen and (max-width: 768px) {
            font-size: 18px; 
        }
    }
`;

const HomeTabIndicator = styled.div`
    position: absolute;
    width: 100px;
    height: 2px;
    background: #343a40;
    bottom: -10px;
    left: calc(var(--tab-index) * 100px);
    transition: left .2s ease-in-out
`;

const HomeTabRight = styled.div`
    position: relative;
    display: flex;
    svg{
        margin-top: 5px;
        cursor: pointer;
        font-size: 24px;
        color: #868e96;
        stroke: currentcolor;
        fill: currentcolor;
        stroke-width: 0;
        height: 1em;
        width: 1em;
    }
`;

const HomeTabSelector = styled.div `
    cursor: pointer;
    @media screen and (max-width: 1024px) {
            width: 84px;
            font-size: 12px;
        }
    width: 84px;
    background: #fff;
    height: 32px;
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-left: 8px;
    padding-right: 8px;
    margin-right: 10px;
    font-weight: 600;
    color: #495057;
    font-size: 14px;
    box-shadow: 0 0 4px rgba(0, 0, 0, .05);
    svg{
        width: 24px;
        height: 24px;
        stroke: currentcolor;
        fill: currentcolor;
        stroke-width: 0;
        margin-top: 0px;
    }
`; 


export default function HomeTab(){
    
    return(
        <HomeWrapper>
            <HomeTabLeft>
                <HomeTabView>
                    <HomTabActive active = {true}>
                        <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0z"></path><path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"></path></svg>
                        <span>트렌딩</span>
                    </HomTabActive>

                    <HomTabActive active = {false}>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 -960 960 960" class="HomeTab_icon__oIs4L"><path d="m489-460 91-55 91 55-24-104 80-69-105-9-42-98-42 98-105 9 80 69zm19 260h224q-7 26-24 42t-44 20L228-85q-33 5-59.5-15.5T138-154L85-591q-4-33 16-59t53-30l46-6v80l-36 5 54 437zm-148-80q-33 0-56.5-23.5T280-360v-440q0-33 23.5-56.5T360-880h440q33 0 56.5 23.5T880-800v440q0 33-23.5 56.5T800-280zm0-80h440v-440H360zM218-164"></path></svg>
                        <span>추천</span>
                    </HomTabActive>

                    <HomTabActive active = {false}>
                        <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0z"></path><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path><path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z"></path></svg>
                        <span>최신</span>
                    </HomTabActive>

                    <HomTabActive active = {false}>
                        <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0z"></path><circle cx="6.18" cy="17.82" r="2.18"></circle><path d="M4 4.44v2.83c7.03 0 12.73 5.7 12.73 12.73h2.83c0-8.59-6.97-15.56-15.56-15.56zm0 5.66v2.83c3.9 0 7.07 3.17 7.07 7.07h2.83c0-5.47-4.43-9.9-9.9-9.9z"></path></svg>
                        <span>피드</span>
                    </HomTabActive>
                    <HomeTabIndicator></HomeTabIndicator>
                </HomeTabView>
            </HomeTabLeft>

            <HomeTabRight>
                <HomeTabSelector>
                    이번 주
                    <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0z"></path><path d="M7 10l5 5 5-5z"></path></svg>
                </HomeTabSelector>
                <svg stroke="currentColor" fill="currentColor" stroke-width="0" viewBox="0 0 24 24" class="HomeTab_extra__x0Vmq" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path fill="none" d="M0 0h24v24H0z"></path><path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"></path></svg>
            </HomeTabRight>

            </HomeWrapper>
    );
}

