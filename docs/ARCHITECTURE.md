# Architecture of Mietbremsi
In this markdown we explain the complete Architecture of our Mietbremsi-Tool.

## Visual Language
In order to understand the diagrams, we refer to our Visual Language: ![Visual Diagram Language](diagrams/visual_language.png)

## Architecture Overview
![Complete Architecture Overview](diagrams/overview_arch.png)
The Flow of the Tool starts with the Button injection. This is the button that is displayed on the rental property website of your liking, most likely close to the "Kaltmiete"-Display. Once clicked the Parser-Module get's activated. The Parser scrapes the information from the currently opened website DOM and gives the unstructured data to the converter. The converter then converts the information into structured form while also checking if there are any missing values.

After the Backend-Manager receives the information, it first uses the Cache-Module in order to check if we already calculated the "Mietbremse"-value (translates roughly to Rent Freeze) of the given appartment. If yes, the Backend-Manager returns the information to the UI. If not it utilizes the Mietbremse-Calculator-module in order to calculate the "Mietbremse"-value. The Mietbremse-Calculator has a sub-module called Wohnlage-Getter. This refers to a obligatory attribute in the german Mietbremse-Legislative, it can be best translated as residential area, but refers specifically to the quality of said residential area.

Finally the UI either receives some missing value Structured Rental Property Info (SRPI), this means some values that are important to the calculation couldn't be red from the Website-DOM. In this case the popup-UI of our web extension will ask the user to input the missing values to the best of their abilities. After that the full SRPI will be send to the backend. The UI could also receive a Mietbremse-Result (MBR) in which case it will use the Result-Report module to display the results.