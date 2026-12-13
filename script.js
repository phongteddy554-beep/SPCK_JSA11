const orderForm = document.getElementById('orderForm');

if (orderForm) {
    orderForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = document.getElementById('customerName').value.trim();
        const phone = document.getElementById('customerPhone').value.trim();
        const address = document.getElementById('customerAddress').value.trim();

        alert(
            '🎉 Đặt hàng thành công!\n' +
            'Người nhận: ' + name + '\n' +
            'SĐT: ' + phone + '\n' +
            'Địa chỉ: ' + address + '\n' +
            'TechMouse sẽ liên hệ xác nhận đơn sớm nhất!'
        );

        orderForm.reset();
        window.location.hash = '';
    });
}