// Array para almacenar los productos del carrito
let carrito = [];

// Función para agregar producto al carrito
function agregarProducto(nombre, precio) {
    const producto = {
        nombre: nombre,
        precio: parseFloat(precio)
    };
    
    carrito.push(producto);
    mostrarCarrito();
    calcularTotal();
}

// Función para mostrar productos en el carrito
function mostrarCarrito() {
    const listaCarrito = document.getElementById('lista-carrito');
    
    if (carrito.length === 0) {
        listaCarrito.innerHTML = '<p class="carrito-vacio">Tu carrito está vacío</p>';
        return;
    }
    
    let html = '';
    carrito.forEach((producto, index) => {
        html += `
            <div class="carrito-item">
                <span class="carrito-item-nombre">${producto.nombre}</span>
                <span class="carrito-item-precio">$${producto.precio.toFixed(2)}</span>
            </div>
        `;
    });
    
    listaCarrito.innerHTML = html;
}

// Función para calcular el total
function calcularTotal() {
    const total = carrito.reduce((sum, producto) => sum + producto.precio, 0);
    document.getElementById('total-precio').textContent = `$${total.toFixed(2)}`;
}

// Función para vaciar el carrito
function vaciarCarrito() {
    carrito = [];
    mostrarCarrito();
    calcularTotal();
}

// Event listeners cuando el DOM está cargado
document.addEventListener('DOMContentLoaded', function() {
    // Agregar event listeners a todos los botones de agregar al carrito
    const botonesAgregar = document.querySelectorAll('.btn-agregar');
    
    botonesAgregar.forEach(boton => {
        boton.addEventListener('click', function() {
            const nombre = this.getAttribute('data-nombre');
            const precio = this.getAttribute('data-precio');
            agregarProducto(nombre, precio);
            
            // Feedback visual
            this.textContent = '¡Agregado!';
            this.style.backgroundColor = '#00cc6f';
            
            setTimeout(() => {
                this.textContent = 'Agregar al carrito';
                this.style.backgroundColor = '#00ff88';
            }, 1000);
        });
    });
    
    // Event listener para vaciar carrito
    const btnVaciar = document.getElementById('btn-vaciar');
    btnVaciar.addEventListener('click', function() {
        if (carrito.length > 0) {
            if (confirm('¿Estás seguro de que quieres vaciar el carrito?')) {
                vaciarCarrito();
            }
        }
    });
    
    // Event listener para el formulario de contacto
    const formulario = document.querySelector('.contacto-form');
    formulario.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('¡Gracias por tu mensaje! Nos pondremos en contacto contigo pronto.');
        this.reset();
    });
    
    // Smooth scroll para los enlaces del menú
    const enlaces = document.querySelectorAll('nav a');
    enlaces.forEach(enlace => {
        enlace.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
