import { useState } from "react";

export function Score({clickedList,bestScore}) { 

    return ( 
        <>
        <span id="current-score">Current score: {clickedList.length + " "}</span>
        <span id="best-score">Best score: {bestScore}</span>
        </>
    )

}