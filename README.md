version node 24
Librerias utilizadas
- express

Instrucciones para correr en desarrollo

comando "node index.js"

---------
ruta de servicio google publicado :

postman request POST 'https://node-service-953268766315.northamerica-northeast1.run.app/procesar' \
  --header 'Content-Type: application/json' \
  --body '{
    "Q": [
        [
            -0.3651483716701107,
            0.2266716622404419,
            -0.9029322367729604
        ],
        [
            -0.18257418583505536,
            -0.9685061932091614,
            -0.16929979439493
        ],
        [
            -0.9128709291752767,
            0.10303257374565544,
            0.3950328535881704
        ]
    ],
    "R": [
        [
            -5.477225575051661,
            -0.7302967433402212
        ],
        [
            0,
            3.235222815613581
        ],
        [
            0,
            0
        ]
    ]
}'