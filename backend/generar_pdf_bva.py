from pathlib import Path

LIMITE = 10 * 1024 * 1024
CARPETA = Path("test-files-bva")
CARPETA.mkdir(exist_ok=True)

def crear_pdf(tamano):
    encabezado = b"%PDF-1.4\n%\xe2\xe3\xcf\xd3\n"

    objetos = [
        b"1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
        b"2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
        b"3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 200 200] /Resources << >> /Contents 4 0 R >>\nendobj\n",
        b"4 0 obj\n<< /Length 0 >>\nstream\n\nendstream\nendobj\n",
    ]

    base = bytearray(encabezado)
    offsets = []

    for objeto in objetos:
        offsets.append(len(base))
        base.extend(objeto)

    base = bytes(base)
    relleno_len = tamano - len(base) - 200

    for _ in range(20):
        relleno = b"%" + b"P" * (relleno_len - 2) + b"\n"
        posicion_xref = len(base) + len(relleno)

        xref = b"xref\n0 5\n0000000000 65535 f \n"

        for posicion in offsets:
            xref += f"{posicion:010d} 00000 n \n".encode()

        trailer = (
            b"trailer\n<< /Size 5 /Root 1 0 R >>\nstartxref\n"
            + str(posicion_xref).encode()
            + b"\n%%EOF\n"
        )

        resultado = base + relleno + xref + trailer
        diferencia = tamano - len(resultado)

        if diferencia == 0:
            return resultado

        relleno_len += diferencia

    raise RuntimeError("No fue posible generar el PDF con el tamaño exacto.")

archivos = {
    "P4_TC01_control.pdf": 1 * 1024 * 1024,
    "P4_TC02_limite_menos_1.pdf": LIMITE - 1,
    "P4_TC03_limite_exacto.pdf": LIMITE,
    "P4_TC04_limite_mas_1.pdf": LIMITE + 1,
}

for nombre, tamano in archivos.items():
    ruta = CARPETA / nombre
    ruta.write_bytes(crear_pdf(tamano))
    print(f"{nombre}: {ruta.stat().st_size:,} bytes")

print("\nArchivos de prueba generados.")
