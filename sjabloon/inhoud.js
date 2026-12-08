// Kopieer de hele map sjabloon. Wijzig de lescode, lesgegevens en opdrachten.
// Het nummer van het juiste antwoord begint bij 1. Verdubbel een vraagblok voor extra vragen.
const les={
 id:"interview", jaar:5, semester:2, vak:"Spreken", minuten:15, art:"microfoon",
 titel:"Een interview afnemen",
 doel:"Je stelt een open vraag en gebruikt een detail uit het antwoord om door te vragen.",
 kop:"Van ja of nee naar een verhaal",
 theorie:"Na een wedstrijd wil je achterhalen waarom de ploeg anders ging spelen. Op ‘Was het spannend?’ kan de kapitein met één woord antwoorden. Met ‘Wat veranderde er na de rust?’ nodig je de kapitein uit om te vertellen.\n\nLuister naar een concreet detail. Zegt de kapitein ‘We stonden plots veel dichter bij elkaar’, vraag dan wat die kleinere afstand opleverde. Zo sluit je aan bij het antwoord.",
 vragen:[
  {vraag:"Met welke openingsvraag laat je een speler het keerpunt in de wedstrijd beschrijven?",keuzes:["Was de tweede helft beter?","Op welk moment kantelde de wedstrijd volgens jou en wat gebeurde er toen?","Was het doelpunt van je ploegmaat beslissend?"],juist:2,uitleg:"De speler kiest zelf het moment en beschrijft wat er gebeurde. De andere vragen sturen aan op ja of nee."},
  {vraag:"De speler zegt dat er na de rust meer overleg was. Welke vervolgvraag sluit daarbij aan?",keuzes:["Welke afspraak maakten jullie en hoe zag je die terug op het veld?","Wie is je favoriete speler?","Hoeveel supporters zaten er op de tribune?"],juist:1,uitleg:"Je pikt het woord ‘overleg’ op en vraagt naar een concrete afspraak en het effect ervan."},
  {vraag:"Welke vraag laat het oordeel volledig aan de speler over?",keuzes:["Waarom maakte de coach die slechte wissel?","Vond je die wissel ook zo slim?","Hoe heb je de wissel ervaren?"],juist:3,uitleg:"De woorden ‘slechte’ en ‘slim’ leggen de speler al een oordeel voor. De derde vraag laat ruimte voor het eigen standpunt."}
 ],
 exit:"Een speler vertelt dat de ploeg na de pauze rustiger werd. Schrijf één open vervolgvraag en leg uit op welk detail je inspeelt."
};
