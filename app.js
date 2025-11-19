window.onload = () => {
    console.log("JS file loaded")

    function buildClock() {

        const date = new Date();

        // console.log(date);

        // time: Hours Minutes Seconds
        let hours = date.getHours(); // 0 to 23 hours
        let minutes = date.getMinutes(); // o to 59 
        let seconds = date.getSeconds(); // o to 59
        // let milliseconds = date.getMilliseconds(); // o to 999

        hours = hours < 10 ? "0" + hours : hours;
        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        document.querySelector('#clock-hours').innerHTML = hours;
        document.querySelector('#clock-minutes').innerHTML = minutes;
        document.querySelector('#clock-seconds').innerHTML = seconds;

        //Day Month Year

        // 1. Create arrays to convert numbers to names
        const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
        const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

        // 2. Get the raw numbers
        let dayOfWeek = date.getDay();   // 0-6 (Sunday is 0)
        let dayOfMonth = date.getDate(); // 1-31
        let month = date.getMonth();     // 0-11
        let year = date.getFullYear();

        // 3. format the string: "WEDNESDAY, 19 NOVEMBER 2025"
        let dateString = `${days[dayOfWeek]}, ${dayOfMonth} ${months[month]} ${year}`;

        // 4. Inject into HTML
        document.querySelector('#date-display').innerHTML = dateString;
        setTimeout(buildClock, 10);

    }

    buildClock();
    // console.log("JS Script ended");
}

