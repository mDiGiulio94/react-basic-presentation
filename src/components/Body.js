import React, { useState, useEffect, useContext } from "react";
import styled from "styled-components";

const CoreConcept = (props) => {
    return (
        <Container>
            <li>
                <img src={props.image} alt={props.title} />
                <h3>{props.title}</h3>
                <p>{props.description}</p>
            </li>
  </Container>
)

}

const Container = styled.div`



`

export default CoreConcept