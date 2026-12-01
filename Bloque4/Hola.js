    const nombre = "Max";
    console.log('Hola, ${nombre}. Esto lo ejecutara Node ${process.version}');

    for (let i = 1; i <= 3; i++) {
        console.log('Pieza ${i} montada');
    }

    console.log("¿Hay document?", typeof document);