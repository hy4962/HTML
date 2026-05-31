    function addRow()
    {
    //引用表格对象
    var table = document.getElementById("myTable");
    
    
    //获取表格行数
    var lenth = table.rows.length;

    //插入行节点内容
    var newRow = table.insertRow(lenth);
    console.log(newRow);

    var namecol = newRow.insertCell(0);
    var agecol = newRow.insertCell(1);
    var btncol = newRow.insertCell(2);

    namecol.innerText = "未命名";
    agecol.innerText = "-1";
    btncol.innerHTML = "<button onclick='editRow(this)'>修改</button><button onclick='deleteRow(this)'>删除</button>";
    }

    //删除行
    function deleteRow(btn) 
    {
    var row = btn.parentNode.parentNode;//要先获取到按钮所在的行,父节点(td)的父节点(tr)，再删除
    console.log(row);
    row.parentNode.removeChild(row);
    }



    function editRow(btn)
    {
    var row = btn.parentNode.parentNode;//要先获取到按钮所在的行,父节点(td)的父节点(tr)，再修改
    
    var name = row.cells[0].innerText;
    var age = row.cells[1].innerText;

    var newName = prompt("请输入新的名字", name);
    var newAge = prompt("请输入新的年龄", age);

    row.cells[0].innerText = newName;
    row.cells[1].innerText = newAge;
    }