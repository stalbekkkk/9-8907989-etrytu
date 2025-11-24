let text = document.getElementById('text')
let list = document.getElementById('list')

const AddToDo = () => {
    
    if (text.value.trim() == '') {
        alert('маалымат жаз')
    }else {
        let li = document.createElement('li')
    li.innerHTML = text.value
    list.append(li)
    text.value = ''
    }
}

