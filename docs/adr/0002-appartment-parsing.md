# ADR XXXX: 

Date: 08/06/2026
Status: Accepted

## Context
"Mietbremse" only works on rental properties, that are for rent, this obviously does not include rental properties for sale or "Tauschwohnungen". The question is, when do we check, which type of rental property the user views currently.

## Decision
We decided, that the button-injection will handle this, so the button only get's displayed on listings, where the type of rental property is already applicable to a "Mietbremse".

## Consequences
This way only people, that actually can utilize the tool can see the button and activate it. Additionally if we would do this on a later stage, this would mean, handling a lot more types and edge-cases, especially regarding how to display the information in the popup and probably leaving people confused. One small note however: There is a possibility, that users might correctly install the extension, but simply not realize the that they did not choose the correct listing type and might wonder if they did something wrong. This is something we need to handle, though it is better to evaluate this once we got some user feedback.