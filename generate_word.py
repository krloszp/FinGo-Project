import sys
from docx import Document
from docx.shared import Pt
from docx.enum.text import WD_ALIGN_PARAGRAPH

def main():
    doc = Document()

    def add_heading(text, level=1):
        doc.add_heading(text, level=level)

    def add_paragraph(text, bold=False):
        p = doc.add_paragraph()
        run = p.add_run(text)
        run.bold = bold
        return p

    # PORTADA
    doc.add_heading('Informe: Evidencia de producto: GA10-220501097-AA13-EV01 - Documentación plan de capacitación y Acta de entrega del proyecto de software', 0)

    add_paragraph('Presentado por: [Tu Nombre / El Aprendiz]', bold=True)
    add_paragraph('Programa de Formación: Análisis y Desarrollo de Software (ADSO)', bold=True)
    add_paragraph('Proyecto: FinGo - Plataforma de Gestión Financiera', bold=True)
    add_paragraph('Ficha: [Número de ficha]', bold=True)
    add_paragraph('Instructor: [Nombre del Instructor]', bold=True)
    add_paragraph('Servicio Nacional de Aprendizaje (SENA)', bold=True)
    add_paragraph('Fecha: 11 de Mayo de 2026', bold=True)

    doc.add_page_break()

    # 1. INTRODUCCIÓN
    add_heading('1. INTRODUCCIÓN', 1)
    add_paragraph('En la fase final del ciclo de vida del desarrollo de software, la transición y entrega del producto al cliente son etapas críticas que garantizan la correcta adopción y el éxito del proyecto. Como parte de la implementación del sistema "FinGo", una plataforma de gestión financiera moderna impulsada por inteligencia artificial, es imperativo formalizar el cierre del proyecto y la transferencia de conocimientos.')
    add_paragraph('El presente informe documenta los modelos de dos actas fundamentales usadas al final del proceso de implantación: el Acta de Satisfacción del Cliente en el Proceso de Capacitación y el Acta Final de Entrega de Software. Estos instrumentos no solo representan la culminación técnica del desarrollo, sino que también actúan como soporte legal y administrativo que certifica que el sistema cumple con los requerimientos pactados y que los usuarios finales han adquirido las competencias necesarias para operar la plataforma de manera autónoma. A través de este documento, presento la estructura y contenido de estas actas, evidenciando el cumplimiento de los estándares de calidad en la entrega de proyectos de software.')

    # 2. OBJETIVOS
    add_heading('2. OBJETIVOS', 1)
    add_heading('2.1. Objetivo General', 2)
    add_paragraph('Diseñar y estructurar los modelos de actas para el cierre y entrega del proyecto de software "FinGo", formalizando tanto la capacitación de los usuarios como la entrega final del producto al cliente.')

    add_heading('2.2. Objetivos Específicos', 2)
    doc.add_paragraph('Construir un modelo de Acta de Capacitación que registre detalladamente los temas abordados, el cumplimiento de los objetivos pedagógicos y la satisfacción del cliente respecto a la formación recibida para el uso del sistema.', style='List Bullet')
    doc.add_paragraph('Elaborar un modelo de Acta de Entrega Final de Software que consolide la información del producto entregado, garantizando que el receptor valide la completitud y funcionalidad del sistema.', style='List Bullet')
    doc.add_paragraph('Aplicar normas básicas de presentación de documentos escritos para la entrega de informes técnicos, asegurando claridad, profesionalismo y rigor metodológico.', style='List Bullet')

    # 3. JUSTIFICACIÓN
    add_heading('3. JUSTIFICACIÓN', 1)
    add_paragraph('La formalización de la entrega de un proyecto de software es una práctica indispensable en la ingeniería de software moderna. Durante el desarrollo de FinGo, se han invertido recursos significativos en el diseño, la codificación (integrando tecnologías como FastAPI y Google Gemini) y las pruebas del sistema. Sin embargo, sin una adecuada transferencia de conocimientos y una aceptación formal por parte del cliente, el éxito del proyecto puede verse comprometido por una mala adopción del usuario o malentendidos sobre el alcance de lo entregado.')
    add_paragraph('He elaborado estos modelos de actas para asegurar que el proceso de implantación esté respaldado documentalmente. El acta de capacitación justifica y evidencia que se ha dotado a los usuarios de las habilidades operativas necesarias. Por otro lado, el acta de entrega final protege tanto al equipo de desarrollo como al cliente, estableciendo una línea base clara sobre qué versión del software se entrega, sus características y la aceptación de las condiciones actuales, delimitando así futuras responsabilidades y abriendo paso a las fases de mantenimiento o soporte.')

    # 4. CONTENIDO DEL INFORME: MODELOS DE ACTAS
    add_heading('4. CONTENIDO DEL INFORME: MODELOS DE ACTAS', 1)
    add_paragraph('A continuación, presento los modelos propuestos, diseñados específicamente para el contexto del proyecto FinGo.')

    # 4.1. MODELO 1
    add_heading('4.1. MODELO 1: Acta de Satisfacción del Cliente en el Proceso de Capacitación en el Sistema', 2)
    add_paragraph('ACTA DE CAPACITACIÓN Y SATISFACCIÓN DEL CLIENTE', bold=True)
    p = doc.add_paragraph()
    p.add_run('PROYECTO: ').bold = True
    p.add_run('FinGo - Plataforma de Gestión Financiera\n')
    p.add_run('ACTA N°: ').bold = True
    p.add_run('001-CAP\n')
    p.add_run('FECHA DE CAPACITACIÓN: ').bold = True
    p.add_run('[DD/MM/AAAA]\n')
    p.add_run('HORA DE INICIO: ').bold = True
    p.add_run('[00:00] ')
    p.add_run('HORA DE FINALIZACIÓN: ').bold = True
    p.add_run('[00:00]\n')
    p.add_run('LUGAR/MODALIDAD: ').bold = True
    p.add_run('[Presencial - Oficinas del Cliente / Virtual - Microsoft Teams/Zoom]')

    add_paragraph('1. IDENTIFICACIÓN DE LOS PARTICIPANTES', bold=True)
    doc.add_paragraph('Capacitador (Desarrollador/Analista): [Nombre del Aprendiz/Capacitador], Rol: [Ej: Líder Técnico]', style='List Bullet')
    doc.add_paragraph('Cliente / Usuarios Asistentes:', style='List Bullet')
    doc.add_paragraph('[Nombre del Usuario 1], Rol: [Ej: Administrador Financiero]', style='List Continue')
    doc.add_paragraph('[Nombre del Usuario 2], Rol: [Ej: Usuario Operativo]', style='List Continue')

    add_paragraph('2. OBJETIVOS DE LA CAPACITACIÓN', bold=True)
    doc.add_paragraph('Proporcionar al cliente los conocimientos necesarios para la correcta operación del módulo principal del dashboard de FinGo.', style='List Bullet')
    doc.add_paragraph('Instruir sobre el registro, edición y eliminación de ingresos y gastos.', style='List Bullet')
    doc.add_paragraph('Explicar el funcionamiento de las integraciones avanzadas, específicamente la consulta y uso del Asesor de Inteligencia Artificial (Google Gemini).', style='List Bullet')
    doc.add_paragraph('Validar la comprensión de los usuarios mediante ejercicios prácticos en un entorno de pruebas.', style='List Bullet')

    add_paragraph('3. TEMAS DESARROLLADOS (AGENDA)', bold=True)
    table = doc.add_table(rows=1, cols=3)
    table.style = 'Table Grid'
    hdr_cells = table.rows[0].cells
    hdr_cells[0].text = 'Ítem'
    hdr_cells[1].text = 'Descripción del Tema'
    hdr_cells[2].text = 'Duración'

    row_cells = table.add_row().cells
    row_cells[0].text = '1'
    row_cells[1].text = 'Introducción a FinGo: Acceso al sistema, autenticación y vista general del Dashboard.'
    row_cells[2].text = '10 min'

    row_cells = table.add_row().cells
    row_cells[0].text = '2'
    row_cells[1].text = 'Gestión de Transacciones: Formateo de montos, creación de nuevos registros (ingresos/gastos) y eliminación de registros.'
    row_cells[2].text = '15 min'

    row_cells = table.add_row().cells
    row_cells[0].text = '3'
    row_cells[1].text = 'Visualización de Datos: Interpretación de los gráficos de Chart.js y resúmenes financieros.'
    row_cells[2].text = '10 min'

    row_cells = table.add_row().cells
    row_cells[0].text = '4'
    row_cells[1].text = 'Uso del Asesor de IA: Cómo interactuar con el asistente virtual de FinGo, formulación de consultas y análisis de recomendaciones.'
    row_cells[2].text = '15 min'

    row_cells = table.add_row().cells
    row_cells[0].text = '5'
    row_cells[1].text = 'Sesión Práctica y Preguntas: Uso guiado del sistema por parte del cliente y resolución de dudas.'
    row_cells[2].text = '10 min'

    add_paragraph('4. RESULTADOS DE LA EVALUACIÓN Y SATISFACCIÓN', bold=True)
    add_paragraph('El cliente evalúa los siguientes aspectos de la capacitación (1: Deficiente - 5: Excelente):')
    doc.add_paragraph('Claridad en la exposición de los temas: [  ]', style='List Bullet')
    doc.add_paragraph('Dominio del tema por parte del capacitador: [  ]', style='List Bullet')
    doc.add_paragraph('Utilidad y aplicabilidad del contenido: [  ]', style='List Bullet')
    doc.add_paragraph('Material didáctico/documentación entregada: [  ]', style='List Bullet')
    doc.add_paragraph('Nivel de satisfacción general: [  ]', style='List Bullet')

    add_paragraph('5. CONCLUSIONES Y OBSERVACIONES', bold=True)
    doc.add_paragraph('Conclusiones: Los usuarios demostraron capacidad para navegar la interfaz y registrar transacciones financieras sin asistencia. Comprendieron satisfactoriamente el uso de la herramienta de Inteligencia Artificial para la asesoría financiera.', style='List Bullet')
    doc.add_paragraph('Observaciones: El cliente solicita que se le envíe una guía rápida (PDF) como material de apoyo adicional sobre los códigos de error comunes.', style='List Bullet')
    doc.add_paragraph('Compromisos: El capacitador se compromete a enviar el manual de usuario en un plazo no mayor a 2 días hábiles.', style='List Bullet')

    add_paragraph('6. FIRMAS DE CONFORMIDAD', bold=True)
    add_paragraph('En constancia de la realización y satisfacción de la capacitación descrita, se firma la presente acta:')

    add_paragraph('\n_________________________________')
    add_paragraph('Firma del Capacitador', bold=True)
    add_paragraph('Nombre:  \nCC:  ')

    add_paragraph('\n_________________________________')
    add_paragraph('Firma del Cliente / Usuario Principal', bold=True)
    add_paragraph('Nombre:  \nCC:  \nCargo:  ')

    doc.add_page_break()

    # 4.2. MODELO 2
    add_heading('4.2. MODELO 2: Acta Final de Entrega de Software', 2)

    add_paragraph('ACTA FINAL DE ENTREGA DE PROYECTO DE SOFTWARE', bold=True)
    p2 = doc.add_paragraph()
    p2.add_run('PROYECTO: ').bold = True
    p2.add_run('FinGo - Plataforma de Gestión Financiera\n')
    p2.add_run('ACTA N°: ').bold = True
    p2.add_run('001-ENT\n')
    p2.add_run('FECHA DE ENTREGA: ').bold = True
    p2.add_run('[DD/MM/AAAA]\n')
    p2.add_run('CIUDAD: ').bold = True
    p2.add_run('[Ciudad]')

    add_paragraph('1. INFORMACIÓN DE LAS PARTES', bold=True)
    add_paragraph('Parte que Entrega (Proveedor/Desarrollador):', bold=True)
    doc.add_paragraph('Nombre / Razón Social: [Nombre del Aprendiz / Equipo de Desarrollo]', style='List Bullet')
    doc.add_paragraph('Representante: [Nombre del Líder del Proyecto]', style='List Bullet')
    doc.add_paragraph('Documento/NIT: [Número de Identificación]', style='List Bullet')

    add_paragraph('Parte que Recibe (Cliente):', bold=True)
    doc.add_paragraph('Nombre / Razón Social: [Nombre de la Empresa o Cliente Final]', style='List Bullet')
    doc.add_paragraph('Representante Autorizado: [Nombre del receptor]', style='List Bullet')
    doc.add_paragraph('Cargo: [Cargo del receptor]', style='List Bullet')
    doc.add_paragraph('Documento/NIT: [Número de Identificación]', style='List Bullet')

    add_paragraph('2. DESCRIPCIÓN GENERAL DEL PRODUCTO ENTREGADO', bold=True)
    add_paragraph('Se hace entrega formal del sistema de software denominado "FinGo", versión [1.0.0], el cual incluye los siguientes componentes y entregables:')
    doc.add_paragraph('Aplicación Web: Sistema funcional desplegado y accesible que incluye: Dashboard interactivo, Gráficos dinámicos y Módulo de IA (Google Gemini).', style='List Bullet')
    doc.add_paragraph('Código Fuente: Repositorio completo del código (Backend en FastAPI, Frontend en HTML/CSS/JS, scripts de automatización).', style='List Bullet')
    doc.add_paragraph('Documentación: Manual de Usuario, Plan de Capacitación, Documento de Arquitectura y Credenciales de acceso.', style='List Bullet')
    doc.add_paragraph('Entorno de Ejecución: Archivos de configuración de entorno (.env), y configuración de dependencias.', style='List Bullet')

    add_paragraph('3. VERIFICACIÓN Y VALIDACIÓN', bold=True)
    add_paragraph('El cliente certifica que:')
    doc.add_paragraph('El software ha sido instalado y configurado correctamente en los ambientes acordados.', style='List Number')
    doc.add_paragraph('Se han realizado las pruebas de aceptación de usuario (UAT), comprobando que el sistema cumple con los requisitos funcionales.', style='List Number')
    doc.add_paragraph('Se ha recibido la capacitación correspondiente para la correcta operación del sistema.', style='List Number')

    add_paragraph('4. OBSERVACIONES Y GARANTÍA', bold=True)
    doc.add_paragraph('Garantía: El software cuenta con un periodo de garantía y soporte técnico gratuito de [X] meses a partir de la firma de esta acta, cubriendo únicamente fallos de código (bugs). Nuevos requerimientos serán cotizados por separado.', style='List Bullet')
    doc.add_paragraph('Observaciones: El sistema se entrega a entera satisfacción del cliente. Las llaves de API han sido configuradas bajo la responsabilidad del cliente.', style='List Bullet')

    add_paragraph('5. FIRMAS DE ACEPTACIÓN', bold=True)
    add_paragraph('Por medio de la presente acta, las partes declaran su total conformidad con la entrega y recepción del producto de software descrito, firmando a los [Días] días del mes de [Mes] del año [Año].')

    add_paragraph('\n_________________________________')
    add_paragraph('Entrega: (Proveedor/Desarrollador)', bold=True)
    add_paragraph('Nombre:  \nCargo:  ')

    add_paragraph('\n_________________________________')
    add_paragraph('Recibe: (Cliente)', bold=True)
    add_paragraph('Nombre:  \nCargo:  ')

    doc.add_page_break()

    # 5. CONCLUSIÓN
    add_heading('5. CONCLUSIÓN', 1)
    add_paragraph('La elaboración de estas actas representa un hito crucial en el ciclo formativo y profesional del desarrollo de software. Al diseñar el Acta de Capacitación y el Acta de Entrega Final para el proyecto FinGo, he podido comprender la importancia de la trazabilidad y la gestión documental en la relación con el cliente. Estas herramientas no son meros formalismos; son mecanismos de aseguramiento de calidad que protegen el esfuerzo del desarrollador y garantizan la inversión del cliente, cerrando de manera transparente y estructurada la fase de implementación del proyecto. De esta manera, se cumple exitosamente con la evidencia requerida, demostrando competencia tanto en las habilidades blandas de gestión como en las prácticas administrativas asociadas a la ingeniería de software.')

    # 6. BIBLIOGRAFÍA
    add_heading('6. BIBLIOGRAFÍA', 1)
    doc.add_paragraph('Sommerville, I. (2011). Ingeniería de Software (9a. ed.). Pearson Educación.', style='List Bullet')
    doc.add_paragraph('Pressman, R. S. (2010). Ingeniería de Software: Un enfoque práctico (7a. ed.). McGraw-Hill.', style='List Bullet')
    doc.add_paragraph('Material de formación SENA: Documentación y cierre de proyectos de TI. Plataforma Territorium.', style='List Bullet')
    doc.add_paragraph('IEEE Standard for Software Verification and Validation (IEEE Std 1012-2012). Consideraciones sobre la aceptación del usuario y transferencia tecnológica.', style='List Bullet')

    doc.save(r'c:\Users\PC\Documents\proyecto\FinGo-Project\docs\GA10-220501097-AA13-EV01_Informe_Actas.docx')

if __name__ == '__main__':
    main()
