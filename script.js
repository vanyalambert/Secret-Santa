
const openButton = document.getElementById("openButton");

openButton.addEventListener("click", () => {
    document.querySelector(".card-container").innerHTML = `
        <p class="top-label">A LITTLE CHRISTMAS SURPRISE</p>


        <h1>Merry Christmas,<br>Malar! </h1>

        <div style="
            max-width:350px;
            margin:35px auto;
            color:#705b4b;
            font-size:16px;
            line-height:1.9;
            text-align:left;
        ">

            <p>Hey Malar! </p>
            <br>

            <p>
                Merry Christmas! I hope you have the most
                wonderful Christmas filled with love,
                laughter and all the little things that
                make you happy.
            </p>
            <br>

            <p>
                You've done so many wonderful things this
                year and I hope you take a moment to
                appreciate just how far you've come.
                You're such a kind, warm-hearted person
                and I genuinely hope life gives you all
                the beautiful things your heart wishes for.
            </p>
            <br>

            <p>
                I hope the coming year brings you endless
                reasons to smile, new adventures, exciting
                opportunities and moments that remind you
                how special you are. You deserve so much
                happiness and I hope 2027 is everything
                you've been wishing for and more.
            </p>
            <br>

            <p>
                Your gift might be arriving a little late,
                but I promise it's on its way! 🎁
            </p>
            <br>

            <p>
                Until then, here's a little Christmas love
                from your Secret Santa.
            </p>
            <br>

            <p>Stay as lovely as you are. </p>
            <br>

            <p>Merry Christmas! </p>
        </div>


        <button id="revealButton">
            But wait... who's your Secret Santa? 
        </button>

        <p class="signature">
            With love, your Secret Santa 
        </p>
    `;

    document.getElementById("revealButton")
        .addEventListener("click", revealSanta);
});

function revealSanta() {
    document.querySelector(".card-container").innerHTML = `

        <p class="top-label">THE BIG REVEAL</p>

        <h1 style="margin-top:45px;">Surprise!!</h1>

        <p style="font-size:18px;color:#876e5c;">
            Your Secret Santa is...
        </p>

        <h1 id="myName" style="
            color:#a34d43;
            font-size:48px;
            margin:40px 0;
            opacity:0;
            transition:opacity 1.5s ease;
        ">
            Vanya! 
        </h1>

        <p style="color:#705b4b;line-height:1.8;">
            Sending you the biggest Christmas hug!
            <br>
            Hope you loved your little surprise. 
        </p>

        <p class="signature">
            Merry Christmas, Malar! 🎅🏻
        </p>
    `;

    setTimeout(() => {
        document.getElementById("myName").style.opacity = "1";
    }, 300);
}
