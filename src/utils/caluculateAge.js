const calculateAge = (birthdate) => {
    const today = new Date();

    const birth = new Date(birthdate);

    let age = today.getFullYear() - birth.getFullYear();

    // const monthDifference =
    //   today.getMonth() - birth.getMonth();



    //    return Math.abs(age) + " Years " + monthDifference + " Months "

    return age
}

module.exports=calculateAge;