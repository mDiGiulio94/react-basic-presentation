import React from "react";
import styled from "styled-components";

export default function TabComponent(props) {

    return (
        <>
            <Container>
                <li>
                 <button className={props.isSelected ? 'active' : null} onClick={props.onSelect}>
                    {props.children}
                 </button>
               </li>
            </Container>

        </>
    )
}

const Container = styled.div`



`