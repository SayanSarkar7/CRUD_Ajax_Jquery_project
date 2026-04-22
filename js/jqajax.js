$(document).ready(function () {
  // Ajax request for Retrieving Data
  function showData() {
    $.ajax({
      url: "retrieve.php",
      method: "GET",
      dataType: "json",
      success: function (data) {
        // console.log(data);
        if (data) {
          x = data;
        } else {
          x = "";
        }
        let output = "";
        for (let i = 0; i < x.length; i++) {
          // console.log(x[i]);
          output +=
            "<tr><td>" +
            x[i].id +
            "</td>" +
            "<td>" +
            x[i].name +
            "</td>" +
            "<td>" +
            x[i].email +
            "</td>" +
            "<td>" +
            x[i].password +
            "</td>" +
            "<td><button class='btn btn-warning btn-sm btn-edit' data-sid=" +
            x[i].id +
            ">Edit</button><button class='btn btn-danger btn-sm btn-del' data-sid=" +
            x[i].id +
            ">Delete</button></td></tr>";
        }
        $("#tbody").html(output);
      },
    });
  }
  showData();

  $("#btnadd").click(function (e) {
    e.preventDefault();
    console.log("clickeddddd");

    let stuIdVal = $("#stuid").val();
    let nameVal = $("#nameid").val();
    let emailVal = $("#emailid").val();
    let passwordVal = $("#passwordid").val();

    // console.log(nameVal, emailVal, passwordVal);

    myData = {id:stuIdVal, name: nameVal, email: emailVal, password: passwordVal };

    $.ajax({
      url: "insert.php",
      method: "POST",
      data: JSON.stringify(myData),
      success: function (data) {
        // console.log(data);
        let msg = "";

        if (data.trim() === "Fill All Fields") {
          msg =
            "<div class='mt-5 mb-3 d-inline-block px-3 py-2 text-white bg-danger fs-5 rounded'>" +
            data +
            "</div>";
        } else {
          msg =
            "<div class='mt-5 mb-3 d-inline-block px-3 py-2 text-white bg-success fs-5 rounded'>" +
            data +
            "</div>";
        }
        // msg =
        //   "<div class='mt-5 d-inline-block px-3 py-2 text-white bg-success fs-5 rounded'>" +
        //   data + "</div>";
        $("#msg").html(msg);
        $("#myform")[0].reset();
        showData();
      },
    });
  });
  //Ajax Request for Deleting Data
  $("#tbody").on("click", ".btn-del", function () {
    console.log("Delete Button Clicked");
    let id = $(this).attr("data-sid");
    // console.log(id);
    mydata = { sid: id };
    myThis = this;
    $.ajax({
      url: "delete.php",
      method: "POST",
      data: JSON.stringify(mydata),
      success: function (data) {
        // console.log(data);
        let msg = "";

        if (data == 0) {
          msg =
            "<div class='mt-5 mb-3 d-inline-block px-3 py-2 text-white bg-danger fs-5 rounded'>Unable to Delete Student</div>";
        } else if (data == 1) {
          msg =
            "<div class='mt-5 mb-3 d-inline-block px-3 py-2 text-white bg-success fs-5 rounded'>Student Deleted Successfully</div>";
          $(myThis).closest("tr").fadeOut();
        }
        $("#msg").html(msg);

        // showData();
      },
    });
  });
  //Ajax Request for Updating Data
  $("#tbody").on("click", ".btn-edit", function () {
    console.log("Edit Button Clicked");
    let id = $(this).attr("data-sid");
    myData={sid:id};
    $.ajax({
      url:"edit.php",
      method:"POST",
      dataType:"JSON",
      data:JSON.stringify(myData),
      success:function(data){
        // console.log(data);
        $("#stuid").val(data.id);
        $("#nameid").val(data.name);
        $("#emailid").val(data.email);
        $("#passwordid").val(data.password);
        
      }
    })

  });
});
