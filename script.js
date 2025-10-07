//Cap nhat gia khi kich thuoc thay doi
function updatePrice() {
    const size = document.getElementById('size').value;
    let price = '$19.97';
    if (size === 'M') price = '$21.97';
    if (size === 'L') price = '$23.97';
    document.getElementById('price').textContent = price;
}