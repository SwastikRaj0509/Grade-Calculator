function calculate() {
    let m1 = Number(document.getElementById("marks1").value);
    let m2 = Number(document.getElementById("marks2").value);
    let m3 = Number(document.getElementById("marks3").value);
    let m4 = Number(document.getElementById("marks4").value);
    let m5 = Number(document.getElementById("marks5").value);

    let result = document.getElementById("result");

    if (!m1 || !m2 || !m3 || !m4 || !m5) {
        result.innerText = "⚠️ Enter all marks!";
        return;
    }

    let total = m1 + m2 + m3 + m4 + m5;
    let percentage = total / 5;

    let grade;

    if (percentage >= 90) grade = "A+";
    else if (percentage >= 80) grade = "A";
    else if (percentage >= 70) grade = "B";
    else if (percentage >= 60) grade = "C";
    else if (percentage >= 50) grade = "D";
    else grade = "F";

    result.innerText =
        "Percentage: " + percentage.toFixed(2) + "% | Grade: " + grade;
}