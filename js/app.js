document.addEventListener('DOMContentLoaded', () => {
    
    const output = document.querySelector('#output');
    const btnNombres = document.querySelector('#btnNombres');
    const btnBasica = document.querySelector('#btnBasica');
    const btnDireccion = document.querySelector('#btnDireccion');
    const btnAvanzada = document.querySelector('#btnAvanzada');
    const btnCompanias = document.querySelector('#btnCompanias');
    const btnOrdenados = document.querySelector('#btnOrdenados');

    if (!output || !btnNombres || !btnBasica || !btnDireccion || !btnAvanzada || !btnCompanias || !btnOrdenados) {
        console.error('Error: No se encontraron todos los elementos del DOM');
        return;
    }

    const print = (data) => {
        output.textContent = (typeof data === 'string') 
            ? data 
            : JSON.stringify(data, null, 2);
    };

    class UsersService {
        constructor() {
            this.users = []; 
        }
        async init() {
            try {
                print('Cargando usuarios...');
                const res = await fetch('https://jsonplaceholder.typicode.com/users');
                this.users = await res.json();
            } catch (error) {
                print(`Error de red: ${error.message}`);
                console.error('Error completo:', error);
            }
        }


        _buscarUsuario() {
            const nombreIngresado = prompt("Ingresa el nombre exacto del usuario:");
            
            if (!nombreIngresado) {
                print("No se ingresó ningún nombre.");
                return null;
            }
            
            const usuario = this.users.find(u => u.name === nombreIngresado);
            
            if (!usuario) {
                print(`Usuario no encontrado: ${nombreIngresado}`);
            }
            
            return usuario;
        }


        listarNombres() {
            if (this.users.length === 0) {
                print("No hay usuarios cargados.");
                return;
            }
            const nombres = this.users.map(u => u.name);
            print(nombres.join('\n'));
        }

        mostrarInfoBasicaPorNombre() {
            const u = this._buscarUsuario();
            if (u) {
                print({ username: u.username, email: u.email });
            }
        }

        mostrarDireccionPorNombre() {
            const u = this._buscarUsuario();
            if (u) {
                print(u.address); 
            }
        }

        mostrarInfoAvanzadaPorNombre() {
            const u = this._buscarUsuario();
            if (u) {
                print({
                    phone: u.phone,
                    website: u.website,
                    company: u.company 
                });
            }
        }

        listarCompaniasYCatchphrase() {
            if (this.users.length === 0) {
                print("No hay usuarios cargados.");
                return;
            }
            const companias = this.users.map(u => `${u.company.name}: "${u.company.catchPhrase}"`);
            print(companias.join('\n'));
        }

        listarNombresOrdenados() {
            if (this.users.length === 0) {
                print("No hay usuarios cargados.");
                return;
            }
            const ordenados = [...this.users]
                .map(u => u.name)
                .sort((a, b) => a.localeCompare(b));
            print(ordenados.join('\n'));
        }
    }

    const svc = new UsersService();
    
    svc.init().then(() => {
        console.log('Aplicación inicializada correctamente');
        
        btnNombres.onclick = () => svc.listarNombres();
        btnBasica.onclick = () => svc.mostrarInfoBasicaPorNombre();
        btnDireccion.onclick = () => svc.mostrarDireccionPorNombre();
        btnAvanzada.onclick = () => svc.mostrarInfoAvanzadaPorNombre();
        btnCompanias.onclick = () => svc.listarCompaniasYCatchphrase();
        btnOrdenados.onclick = () => svc.listarNombresOrdenados();
        
    }).catch(error => {
        console.error('Error al inicializar:', error);
        print(`Error fatal: ${error.message}`);
    });

});
