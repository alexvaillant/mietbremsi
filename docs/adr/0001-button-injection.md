# ADR 0001: Button-Injection 

Date: 08/05/2026
Status: Accepted

## Context
How is the calculation of the "Mietbremse"-Calculation activated?

## Decision
I (Alex) decided to inject a button into the website-DOM in order to make it as easy for the user to activate the calculation.

## Consequences
The original idea was to have a button in the popup.js, but that would have meant 3 clicks for the user to activate the calculation. This way it is one singular click and the button is always visible next to the most important info, the "Kaltmiete". This also might result in higher usage-rates, as it probably will reduce friction, and resolve the issue, that people might simply forget that they have this extension installed.