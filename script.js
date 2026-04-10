function calculateDose()
{
    // 1. Get the values from the inputs
    const tdd = document.getElementById('tdd').value;
    const steroidMg = document.getElementById('steroidDose').value;
    const steroidType = document.querySelector('input[name="steroidType"]:checked').value;
    
    const resultDiv = document.getElementById('result');
    const ratioDiv = document.getElementById('ratio');

    const maxClampTable = {
        prednisone: 50,
        dexamethasone: 7.5
    }


    const clampedSteroid = Math.min(steroidMg, maxClampTable[steroidType]);

    const bucketIndex = Math.floor(tdd / 20);

    const ratioTable = {
        prednisone: [0.2, 0.4, 0.6, 0.8, 1],
        dexamethasone: [1.5, 3, 4.5, 6, 7.5]
    };

    const maxIndex = ratioTable[steroidType].length - 1;
    const safeIndex = Math.min(bucketIndex, maxIndex);

    const selectedRatio = ratioTable[steroidType][safeIndex];


    ratioDiv.innerHTML = `Ratio is ${selectedRatio} U per mg of ${steroidType}`;

    const suggestedDosage = selectedRatio * clampedSteroid;

    document.getElementById('result').innerHTML = `Insulin NPH (Divided Q12H): ${suggestedDosage}`;

}