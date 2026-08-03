window.DASHBOARD_DATA = {
  "defaultTab": "churn",
  "tabs": {
    "churn": {
      "id": "churn",
      "title": "Rekap Churn Reason",
      "description": "Dashboard publik tanpa backend. Data sheet Churn Reason sudah dibake ke bundle statis untuk monitoring cepat dan aman di GitHub Pages.",
      "source": {
        "sheet_url": "https://bytedance.larkoffice.com/wiki/PlPaw3UUCiOYF2koSd2cCADKnDc?sheet=ofkQKZ",
        "sheet_id": "ofkQKZ",
        "sheet_name": "Churn Reason"
      },
      "fetchedAt": 1785732239,
      "heroStats": [
        {
          "label": "Sumber",
          "value": "Churn Reason"
        },
        {
          "label": "Total item",
          "value": 370
        },
        {
          "label": "Coverage",
          "value": 48.6,
          "suffix": "%"
        },
        {
          "label": "Top reason",
          "value": "Waiting Confirmation"
        }
      ],
      "kpis": [
        {
          "label": "Total item",
          "value": 370,
          "description": "Jumlah baris bernomor pada sheet."
        },
        {
          "label": "Sudah ada reason",
          "value": 180,
          "description": "Baris yang sudah memiliki alasan churn."
        },
        {
          "label": "Coverage input",
          "value": 48.6,
          "suffix": "%",
          "description": "Persentase item yang reason-nya sudah terisi."
        },
        {
          "label": "Kategori reason",
          "value": 7,
          "description": "Jumlah kategori alasan unik yang terdeteksi."
        }
      ],
      "insights": [
        {
          "title": "3 alasan teratas",
          "value": "89.4%",
          "description": "Porsi churn yang sudah terkonsentrasi pada tiga kategori utama."
        },
        {
          "title": "Gap alasan #1 vs #2",
          "value": "11.1%",
          "description": "Selisih share antara alasan paling dominan dan runner-up."
        },
        {
          "title": "Baris tanpa reason",
          "value": 190,
          "description": "Item bernomor yang masih kosong dan perlu tindak lanjut input."
        },
        {
          "title": "Detail reason terisi",
          "value": 32,
          "description": "Jumlah baris yang sudah memiliki penjelasan detail tambahan."
        }
      ],
      "gauge": {
        "title": "Status pengisian reason",
        "aLabel": "Sudah terisi",
        "aValue": 180,
        "bLabel": "Belum terisi",
        "bValue": 190,
        "ratio": 48.6,
        "ratioLabel": "coverage",
        "description": "Sparse categorical sheet with numbered rows, reason labels, and optional detail reasons."
      },
      "charts": [
        {
          "title": "Distribusi alasan churn",
          "subtitle": "Perbandingan jumlah per kategori reason utama.",
          "kind": "bar-horizontal",
          "items": [
            {
              "label": "Waiting Confirmation",
              "value": 83
            },
            {
              "label": "Fraud",
              "value": 63
            },
            {
              "label": "Found Another Job",
              "value": 15
            },
            {
              "label": "Personal Reasons",
              "value": 9
            },
            {
              "label": "Compensation not Sufficient",
              "value": 6
            },
            {
              "label": "On Checking",
              "value": 2
            },
            {
              "label": "Difficult Delivery Area",
              "value": 2
            }
          ]
        },
        {
          "title": "Komposisi reason",
          "subtitle": "Share reason dari seluruh baris yang sudah terisi.",
          "kind": "donut",
          "items": [
            {
              "label": "Waiting Confirmation",
              "value": 83
            },
            {
              "label": "Fraud",
              "value": 63
            },
            {
              "label": "Found Another Job",
              "value": 15
            },
            {
              "label": "Personal Reasons",
              "value": 9
            },
            {
              "label": "Compensation not Sufficient",
              "value": 6
            },
            {
              "label": "On Checking",
              "value": 2
            },
            {
              "label": "Difficult Delivery Area",
              "value": 2
            }
          ],
          "centerText": "48.6%\ncoverage"
        },
        {
          "title": "Top detail reason",
          "subtitle": "Detail reason paling sering muncul pada data yang sudah diisi.",
          "kind": "bar-vertical",
          "items": [
            {
              "label": "MENDAPATKAN PEKERJAAN BARU",
              "value": 7
            },
            {
              "label": "MENDAPAT PEKERJAAN BARU",
              "value": 6
            },
            {
              "label": "FRAUD COD",
              "value": 4
            },
            {
              "label": "PENDAPATAN TIDAK SESUAI",
              "value": 4
            },
            {
              "label": "BALIK KE OJOL",
              "value": 2
            },
            {
              "label": "MASALAH KESEHATAN",
              "value": 1
            },
            {
              "label": "DAPAT PAKETNYAA SEDIKIT",
              "value": 1
            },
            {
              "label": "INGINNYA MASUK SORE",
              "value": 1
            }
          ]
        }
      ],
      "matrixTitle": "Mapping reason",
      "matrixSubtitle": "Ringkasan kategori",
      "matrixItems": [
        {
          "pill": "Waiting Confirmation",
          "value": 83,
          "meta": "Share 46.1%",
          "description": "Top detail: Tanpa detail (48)"
        },
        {
          "pill": "Fraud",
          "value": 63,
          "meta": "Share 35.0%",
          "description": "Top detail: Tanpa detail (40)"
        },
        {
          "pill": "Found Another Job",
          "value": 15,
          "meta": "Share 8.3%",
          "description": "Top detail: MENDAPATKAN PEKERJAAN BARU (7)"
        },
        {
          "pill": "Personal Reasons",
          "value": 9,
          "meta": "Share 5.0%",
          "description": "Top detail: Tanpa detail (5)"
        },
        {
          "pill": "Compensation not Sufficient",
          "value": 6,
          "meta": "Share 3.3%",
          "description": "Top detail: PENDAPATAN TIDAK SESUAI (2)"
        },
        {
          "pill": "On Checking",
          "value": 2,
          "meta": "Share 1.1%",
          "description": "Top detail: Tanpa detail (2)"
        },
        {
          "pill": "Difficult Delivery Area",
          "value": 2,
          "meta": "Share 1.1%",
          "description": "Top detail: TIDAK MAU PINDAH SUB DISTRICT (1)"
        }
      ],
      "columnsTitle": "Kolom yang terdeteksi",
      "columns": [
        "NO",
        "ID",
        "Name",
        "Facility Code",
        "Facility Name",
        "Mapping Area",
        "Province",
        "Job Role",
        "Employment Status",
        "Join Date",
        "Join Month",
        "Off Date",
        "Off Month",
        "Outsource Vendor",
        "Reason",
        "Detail Reason",
        "Column_17",
        "Column_18",
        "Column_19",
        "Column_20",
        "Column_21",
        "Column_22",
        "Column_23",
        "Column_24",
        "Column_25",
        "Column_26",
        "Column_27",
        "Column_28",
        "Column_29",
        "Column_30",
        "Column_31",
        "Column_32"
      ],
      "activeColumns": [
        {
          "name": "NO",
          "value": 370
        },
        {
          "name": "Reason",
          "value": 180
        },
        {
          "name": "Detail Reason",
          "value": 32
        },
        {
          "name": "ID",
          "value": 1
        },
        {
          "name": "Column_19",
          "value": 1
        }
      ],
      "filters": [
        "Semua",
        "Waiting Confirmation",
        "Fraud",
        "Found Another Job",
        "Personal Reasons",
        "Compensation not Sufficient",
        "On Checking",
        "Difficult Delivery Area"
      ],
      "filterField": "reason",
      "searchFields": [
        "reason",
        "detail"
      ],
      "searchPlaceholder": "Cari reason / detail reason",
      "emptyMessage": "Tidak ada data yang cocok dengan filter saat ini.",
      "table": {
        "countLabel": "Baris preview statis dari snapshot terbaru.",
        "columns": [
          {
            "key": "no",
            "label": "No"
          },
          {
            "key": "reason",
            "label": "Reason"
          },
          {
            "key": "detail",
            "label": "Detail Reason"
          },
          {
            "key": "sheetRow",
            "label": "Baris Sheet"
          }
        ],
        "rows": [
          {
            "no": 11,
            "reason": "Waiting Confirmation",
            "detail": "Tanpa detail",
            "sheetRow": 13
          },
          {
            "no": 12,
            "reason": "Personal Reasons",
            "detail": "Tanpa detail",
            "sheetRow": 14
          },
          {
            "no": 14,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 16
          },
          {
            "no": 18,
            "reason": "On Checking",
            "detail": "Tanpa detail",
            "sheetRow": 20
          },
          {
            "no": 27,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 29
          },
          {
            "no": 30,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 32
          },
          {
            "no": 39,
            "reason": "Personal Reasons",
            "detail": "MASALAH KESEHATAN",
            "sheetRow": 41
          },
          {
            "no": 40,
            "reason": "Waiting Confirmation",
            "detail": "Tanpa detail",
            "sheetRow": 42
          },
          {
            "no": 49,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 51
          },
          {
            "no": 50,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 52
          },
          {
            "no": 73,
            "reason": "Waiting Confirmation",
            "detail": "Tanpa detail",
            "sheetRow": 75
          },
          {
            "no": 74,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 76
          },
          {
            "no": 84,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 86
          },
          {
            "no": 85,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 87
          },
          {
            "no": 90,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 92
          },
          {
            "no": 117,
            "reason": "Fraud",
            "detail": "FRAUD COD",
            "sheetRow": 119
          },
          {
            "no": 118,
            "reason": "Waiting Confirmation",
            "detail": "Tanpa detail",
            "sheetRow": 120
          },
          {
            "no": 123,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 125
          },
          {
            "no": 124,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 126
          },
          {
            "no": 128,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 130
          },
          {
            "no": 129,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 131
          },
          {
            "no": 138,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 140
          },
          {
            "no": 140,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 142
          },
          {
            "no": 142,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 144
          },
          {
            "no": 149,
            "reason": "Found Another Job",
            "detail": "MENDAPAT PEKERJAAN BARU",
            "sheetRow": 151
          },
          {
            "no": 150,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 152
          },
          {
            "no": 151,
            "reason": "Found Another Job",
            "detail": "MENDAPATKAN PEKERJAAN BARU",
            "sheetRow": 153
          },
          {
            "no": 152,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 154
          },
          {
            "no": 153,
            "reason": "Waiting Confirmation",
            "detail": "Tanpa detail",
            "sheetRow": 155
          },
          {
            "no": 155,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 157
          },
          {
            "no": 156,
            "reason": "Compensation not Sufficient",
            "detail": "DAPAT PAKETNYAA SEDIKIT",
            "sheetRow": 158
          },
          {
            "no": 157,
            "reason": "Found Another Job",
            "detail": "Tanpa detail",
            "sheetRow": 159
          },
          {
            "no": 158,
            "reason": "Waiting Confirmation",
            "detail": "Tanpa detail",
            "sheetRow": 160
          },
          {
            "no": 161,
            "reason": "Waiting Confirmation",
            "detail": "Tanpa detail",
            "sheetRow": 163
          },
          {
            "no": 163,
            "reason": "Waiting Confirmation",
            "detail": "Tanpa detail",
            "sheetRow": 165
          },
          {
            "no": 169,
            "reason": "Waiting Confirmation",
            "detail": "Tanpa detail",
            "sheetRow": 171
          },
          {
            "no": 171,
            "reason": "On Checking",
            "detail": "Tanpa detail",
            "sheetRow": 173
          },
          {
            "no": 173,
            "reason": "Waiting Confirmation",
            "detail": "Tanpa detail",
            "sheetRow": 175
          },
          {
            "no": 174,
            "reason": "Waiting Confirmation",
            "detail": "Tanpa detail",
            "sheetRow": 176
          },
          {
            "no": 176,
            "reason": "Waiting Confirmation",
            "detail": "Tanpa detail",
            "sheetRow": 178
          },
          {
            "no": 186,
            "reason": "Waiting Confirmation",
            "detail": "Tanpa detail",
            "sheetRow": 188
          },
          {
            "no": 188,
            "reason": "Waiting Confirmation",
            "detail": "Tanpa detail",
            "sheetRow": 190
          },
          {
            "no": 190,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 192
          },
          {
            "no": 192,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 194
          },
          {
            "no": 194,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 196
          },
          {
            "no": 196,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 198
          },
          {
            "no": 197,
            "reason": "Waiting Confirmation",
            "detail": "Tanpa detail",
            "sheetRow": 199
          },
          {
            "no": 199,
            "reason": "Waiting Confirmation",
            "detail": "Tanpa detail",
            "sheetRow": 201
          },
          {
            "no": 206,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 208
          },
          {
            "no": 207,
            "reason": "Compensation not Sufficient",
            "detail": "PENDAPATAN TIDAK SESUAI",
            "sheetRow": 209
          },
          {
            "no": 208,
            "reason": "Waiting Confirmation",
            "detail": "Tanpa detail",
            "sheetRow": 210
          },
          {
            "no": 209,
            "reason": "Waiting Confirmation",
            "detail": "Tanpa detail",
            "sheetRow": 211
          },
          {
            "no": 216,
            "reason": "Found Another Job",
            "detail": "MENDAPATKAN PEKERJAAN BARU",
            "sheetRow": 218
          },
          {
            "no": 217,
            "reason": "Found Another Job",
            "detail": "MENDAPAT PEKERJAAN BARU",
            "sheetRow": 219
          },
          {
            "no": 218,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 220
          },
          {
            "no": 219,
            "reason": "Fraud",
            "detail": "FRAUD COD",
            "sheetRow": 221
          },
          {
            "no": 220,
            "reason": "Personal Reasons",
            "detail": "Tanpa detail",
            "sheetRow": 222
          },
          {
            "no": 221,
            "reason": "Waiting Confirmation",
            "detail": "Tanpa detail",
            "sheetRow": 223
          },
          {
            "no": 222,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 224
          },
          {
            "no": 223,
            "reason": "Found Another Job",
            "detail": "MENDAPATKAN PEKERJAAN BARU",
            "sheetRow": 225
          },
          {
            "no": 224,
            "reason": "Found Another Job",
            "detail": "MENDAPATKAN PEKERJAAN BARU",
            "sheetRow": 226
          },
          {
            "no": 225,
            "reason": "Compensation not Sufficient",
            "detail": "BALIK KE OJOL",
            "sheetRow": 227
          },
          {
            "no": 226,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 228
          },
          {
            "no": 227,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 229
          },
          {
            "no": 228,
            "reason": "Found Another Job",
            "detail": "MENDAPATKAN PEKERJAAN BARU",
            "sheetRow": 230
          },
          {
            "no": 229,
            "reason": "Compensation not Sufficient",
            "detail": "PENDAPATAN TIDAK SESUAI",
            "sheetRow": 231
          },
          {
            "no": 230,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 232
          },
          {
            "no": 231,
            "reason": "Waiting Confirmation",
            "detail": "Tanpa detail",
            "sheetRow": 233
          },
          {
            "no": 232,
            "reason": "Waiting Confirmation",
            "detail": "Tanpa detail",
            "sheetRow": 234
          },
          {
            "no": 234,
            "reason": "Found Another Job",
            "detail": "MENDAPAT PEKERJAAN BARU",
            "sheetRow": 236
          },
          {
            "no": 235,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 237
          },
          {
            "no": 236,
            "reason": "Waiting Confirmation",
            "detail": "Tanpa detail",
            "sheetRow": 238
          },
          {
            "no": 237,
            "reason": "Waiting Confirmation",
            "detail": "Tanpa detail",
            "sheetRow": 239
          },
          {
            "no": 238,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 240
          },
          {
            "no": 239,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 241
          },
          {
            "no": 240,
            "reason": "Waiting Confirmation",
            "detail": "Tanpa detail",
            "sheetRow": 242
          },
          {
            "no": 243,
            "reason": "Found Another Job",
            "detail": "MENDAPAT PEKERJAAN BARU",
            "sheetRow": 245
          },
          {
            "no": 244,
            "reason": "Waiting Confirmation",
            "detail": "Tanpa detail",
            "sheetRow": 246
          },
          {
            "no": 245,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 247
          },
          {
            "no": 246,
            "reason": "Fraud",
            "detail": "Tanpa detail",
            "sheetRow": 248
          }
        ]
      }
    },
    "ops": {
      "id": "ops",
      "title": "Ops Data Ramp-up",
      "description": "Sheet Ops Data menampilkan volume pool, target ramp-up, kebutuhan kurir, serta rencana bertahap per hub untuk beberapa wave minggu operasional.",
      "source": {
        "sheet_url": "https://bytedance.larkoffice.com/wiki/PlPaw3UUCiOYF2koSd2cCADKnDc?sheet=WUbOhU",
        "sheet_id": "WUbOhU",
        "sheet_name": "Ops Data"
      },
      "fetchedAt": 1785732231,
      "heroStats": [
        {
          "label": "Sumber",
          "value": "Ops Data"
        },
        {
          "label": "Volume pool",
          "value": 42671
        },
        {
          "label": "Volume plan",
          "value": 29825
        },
        {
          "label": "Gap kurir",
          "value": 355
        }
      ],
      "kpis": [
        {
          "label": "Volume pool",
          "value": 42671,
          "description": "Total volume pool pada level overall."
        },
        {
          "label": "Volume plan",
          "value": 29825,
          "description": "Rencana volume yang ditargetkan untuk ramp-up."
        },
        {
          "label": "Kurir needed",
          "value": 596,
          "description": "Kebutuhan total kurir untuk mencapai plan."
        },
        {
          "label": "Kurir existing",
          "value": 242,
          "description": "Jumlah kurir existing pada snapshot saat ini."
        },
        {
          "label": "Gap kurir",
          "value": 355,
          "description": "Kekurangan kurir terhadap kebutuhan total."
        },
        {
          "label": "LM Delivered W25",
          "value": 82.0,
          "suffix": "%",
          "description": "Delivery rate overall pada minggu 25."
        }
      ],
      "insights": [
        {
          "title": "Hub volume terbesar",
          "value": "Rawa Buaya",
          "description": "Volume pool 15,486."
        },
        {
          "title": "Gap kurir terbesar",
          "value": "Rawa Buaya",
          "description": "Shortage 137 kurir."
        },
        {
          "title": "Top destination plan",
          "value": "Cengkareng Barat",
          "description": "Plan volume 2,755."
        },
        {
          "title": "Perubahan LM rate",
          "value": "-1.0%",
          "description": "Perubahan overall LM Delivered % dari W24 ke W25."
        }
      ],
      "gauge": {
        "title": "Plan vs volume pool",
        "aLabel": "Volume plan",
        "aValue": 29825,
        "bLabel": "Sisa pool",
        "bValue": 12846,
        "ratio": 69.9,
        "ratioLabel": "utilization",
        "description": "Overall W24 LM Delivered 83.0% dan W25 82.0%."
      },
      "charts": [
        {
          "title": "Volume pool per hub",
          "subtitle": "Perbandingan volume pool pada total masing-masing hub.",
          "kind": "bar-horizontal",
          "items": [
            {
              "label": "Kalideres",
              "value": 11799
            },
            {
              "label": "Kembangan",
              "value": 9615
            },
            {
              "label": "Rawa Buaya",
              "value": 15486
            },
            {
              "label": "Tambora",
              "value": 5771
            }
          ]
        },
        {
          "title": "Gap kurir per hub",
          "subtitle": "Shortage kurir terhadap kebutuhan plan di level total hub.",
          "kind": "bar-vertical",
          "items": [
            {
              "label": "Kalideres",
              "value": 87
            },
            {
              "label": "Kembangan",
              "value": 82
            },
            {
              "label": "Rawa Buaya",
              "value": 137
            },
            {
              "label": "Tambora",
              "value": 48
            }
          ]
        },
        {
          "title": "Trajektori plan volume per hub",
          "subtitle": "Existing volume dibandingkan wave plan Week 31, 33, 36, dan 39.",
          "kind": "multi-line",
          "labels": [
            "Existing",
            "Week 31",
            "Week 33",
            "Week 36",
            "Week 39"
          ],
          "series": [
            {
              "label": "Kalideres",
              "values": [
                2400,
                4490,
                1,
                0,
                1
              ]
            },
            {
              "label": "Kembangan",
              "values": [
                5515,
                6286,
                0,
                0,
                0
              ]
            },
            {
              "label": "Rawa Buaya",
              "values": [
                3000,
                5107,
                2,
                0,
                0
              ]
            },
            {
              "label": "Tambora",
              "values": [
                2260,
                3129,
                2,
                0,
                0
              ]
            }
          ]
        }
      ],
      "matrixTitle": "Ringkasan hub total",
      "matrixSubtitle": "Hub total dan readiness ramp-up",
      "matrixItems": [
        {
          "pill": "Kalideres",
          "value": 7617,
          "meta": "Target 70.0% • Gap 87",
          "description": "Pool 11,799 • Kurir 65/152"
        },
        {
          "pill": "Kembangan",
          "value": 7846,
          "meta": "Target 81.0% • Gap 82",
          "description": "Pool 9,615 • Kurir 75/157"
        },
        {
          "pill": "Rawa Buaya",
          "value": 10124,
          "meta": "Target 65.0% • Gap 137",
          "description": "Pool 15,486 • Kurir 65/202"
        },
        {
          "pill": "Tambora",
          "value": 4238,
          "meta": "Target 76.0% • Gap 48",
          "description": "Pool 5,771 • Kurir 37/85"
        }
      ],
      "columnsTitle": "Kolom Ops Data",
      "columns": [
        "Hub Name",
        "destination_l4_name",
        "2026-W24(06/14~06/20)",
        "2026-W25(06/21~06/27)",
        "Volume Pool",
        "Rampup Target %",
        "Volume Plan",
        "Kurir Needed",
        "Kurir Existing",
        "GAP",
        "Existing Volume",
        "% Existing Volume",
        "Plan Volume Rampup",
        "% from Volume Plan",
        "Kurir Needed",
        "Kurir Existing week 27",
        "Kurir existing week 28",
        "Gap Kurir week 27",
        "aktual join",
        "Gap Kurir week 28",
        "Plan Volume Rampup",
        "PCT from Volume Plan",
        "Kurir Needed",
        "Kurir Existing",
        "Gap Kurir",
        "Plan Volume Rampup",
        "PCT from Volume Plan",
        "Kurir Needed",
        "Kurir Existing",
        "Gap Kurir",
        "Plan Volume Rampup",
        "PCT from Volume Plan",
        "Kurir Needed",
        "Kurir Existing",
        "Gap Kurir"
      ],
      "activeColumns": [
        {
          "name": "Hub total",
          "value": 4
        },
        {
          "name": "Destination",
          "value": 28
        },
        {
          "name": "Volume pool",
          "value": 42671
        },
        {
          "name": "Volume plan",
          "value": 29825
        },
        {
          "name": "Kurir needed",
          "value": 596
        }
      ],
      "filters": [
        "Semua",
        "Kalideres",
        "Kembangan",
        "Rawa Buaya",
        "Tambora"
      ],
      "filterField": "hub",
      "searchFields": [
        "hub",
        "destination"
      ],
      "searchPlaceholder": "Cari hub / destination",
      "emptyMessage": "Tidak ada destination yang cocok dengan filter saat ini.",
      "table": {
        "countLabel": "Preview destination dari sheet Ops Data terbaru.",
        "columns": [
          {
            "key": "hub",
            "label": "Hub"
          },
          {
            "key": "destination",
            "label": "Destination"
          },
          {
            "key": "volumePool",
            "label": "Volume Pool"
          },
          {
            "key": "volumePlan",
            "label": "Volume Plan"
          },
          {
            "key": "courierGap",
            "label": "Gap Kurir"
          },
          {
            "key": "w25Pct",
            "label": "LM W25 %",
            "suffix": "%"
          }
        ],
        "rows": [
          {
            "hub": "Rawa Buaya",
            "destination": "Cengkareng Barat",
            "volumePool": 2755,
            "rampupTargetPct": 100.0,
            "volumePlan": 2755,
            "courierNeeded": 55,
            "courierExisting": 9,
            "courierGap": 46,
            "w24Pct": 89.0,
            "w25Pct": 85.0,
            "existingVolume": 700,
            "week31Plan": 992,
            "week33Plan": 0,
            "week36Plan": 0,
            "week39Plan": 0
          },
          {
            "hub": "Rawa Buaya",
            "destination": "Duri Kosambi",
            "volumePool": 2723,
            "rampupTargetPct": 100.0,
            "volumePlan": 2723,
            "courierNeeded": 54,
            "courierExisting": 15,
            "courierGap": 39,
            "w24Pct": 95.0,
            "w25Pct": 83.0,
            "existingVolume": 1000,
            "week31Plan": 1307,
            "week33Plan": 0,
            "week36Plan": 0,
            "week39Plan": 0
          },
          {
            "hub": "Kalideres",
            "destination": "Tegal Alur",
            "volumePool": 2619,
            "rampupTargetPct": 100.0,
            "volumePlan": 2619,
            "courierNeeded": 52,
            "courierExisting": 18,
            "courierGap": 34,
            "w24Pct": 80.0,
            "w25Pct": 81.0,
            "existingVolume": 1000,
            "week31Plan": 1310,
            "week33Plan": 0,
            "week36Plan": 0,
            "week39Plan": 0
          },
          {
            "hub": "Kalideres",
            "destination": "Semanan",
            "volumePool": 2142,
            "rampupTargetPct": 100.0,
            "volumePlan": 2142,
            "courierNeeded": 43,
            "courierExisting": 13,
            "courierGap": 30,
            "w24Pct": 66.0,
            "w25Pct": 72.0,
            "existingVolume": 200,
            "week31Plan": 1007,
            "week33Plan": 0,
            "week36Plan": 0,
            "week39Plan": 0
          },
          {
            "hub": "Kembangan",
            "destination": "Kembangan Utara",
            "volumePool": 2123,
            "rampupTargetPct": 100.0,
            "volumePlan": 2123,
            "courierNeeded": 42,
            "courierExisting": 16,
            "courierGap": 26,
            "w24Pct": 95.0,
            "w25Pct": 94.0,
            "existingVolume": 1136,
            "week31Plan": 1401,
            "week33Plan": 0,
            "week36Plan": 0,
            "week39Plan": 0
          },
          {
            "hub": "Rawa Buaya",
            "destination": "Cengkareng Timur",
            "volumePool": 2819,
            "rampupTargetPct": 72.0,
            "volumePlan": 2030,
            "courierNeeded": 41,
            "courierExisting": 11,
            "courierGap": 30,
            "w24Pct": 71.0,
            "w25Pct": 80.0,
            "existingVolume": 250,
            "week31Plan": 792,
            "week33Plan": 0,
            "week36Plan": 0,
            "week39Plan": 0
          },
          {
            "hub": "Kembangan",
            "destination": "Meruya Utara",
            "volumePool": 1676,
            "rampupTargetPct": 100.0,
            "volumePlan": 1676,
            "courierNeeded": 34,
            "courierExisting": 12,
            "courierGap": 22,
            "w24Pct": 93.0,
            "w25Pct": 92.0,
            "existingVolume": 902,
            "week31Plan": 1106,
            "week33Plan": 0,
            "week36Plan": 0,
            "week39Plan": 0
          },
          {
            "hub": "Kalideres",
            "destination": "Kamal",
            "volumePool": 1462,
            "rampupTargetPct": 100.0,
            "volumePlan": 1462,
            "courierNeeded": 29,
            "courierExisting": 12,
            "courierGap": 17,
            "w24Pct": 75.0,
            "w25Pct": 78.0,
            "existingVolume": 800,
            "week31Plan": 994,
            "week33Plan": 0,
            "week36Plan": 0,
            "week39Plan": 0
          },
          {
            "hub": "Rawa Buaya",
            "destination": "Kapuk",
            "volumePool": 4303,
            "rampupTargetPct": 30.0,
            "volumePlan": 1291,
            "courierNeeded": 26,
            "courierExisting": 15,
            "courierGap": 11,
            "w24Pct": 86.0,
            "w25Pct": 81.0,
            "existingVolume": 450,
            "week31Plan": 904,
            "week33Plan": 0,
            "week36Plan": 0,
            "week39Plan": 0
          },
          {
            "hub": "Kembangan",
            "destination": "Meruya Selatan",
            "volumePool": 1168,
            "rampupTargetPct": 100.0,
            "volumePlan": 1168,
            "courierNeeded": 23,
            "courierExisting": 9,
            "courierGap": 14,
            "w24Pct": 92.0,
            "w25Pct": 91.0,
            "existingVolume": 648,
            "week31Plan": 899,
            "week33Plan": 0,
            "week36Plan": 0,
            "week39Plan": 0
          },
          {
            "hub": "Kembangan",
            "destination": "Srengseng",
            "volumePool": 1834,
            "rampupTargetPct": 61.0,
            "volumePlan": 1119,
            "courierNeeded": 22,
            "courierExisting": 13,
            "courierGap": 9,
            "w24Pct": 86.0,
            "w25Pct": 82.0,
            "existingVolume": 1113,
            "week31Plan": 1119,
            "week33Plan": 0,
            "week36Plan": 0,
            "week39Plan": 0
          },
          {
            "hub": "Rawa Buaya",
            "destination": "Rawa Buaya",
            "volumePool": 1838,
            "rampupTargetPct": 55.0,
            "volumePlan": 1011,
            "courierNeeded": 20,
            "courierExisting": 10,
            "courierGap": 10,
            "w24Pct": 87.0,
            "w25Pct": 86.0,
            "existingVolume": 300,
            "week31Plan": 799,
            "week33Plan": 0,
            "week36Plan": 0,
            "week39Plan": 0
          },
          {
            "hub": "Kembangan",
            "destination": "Joglo",
            "volumePool": 1418,
            "rampupTargetPct": 70.0,
            "volumePlan": 993,
            "courierNeeded": 20,
            "courierExisting": 13,
            "courierGap": 7,
            "w24Pct": 83.0,
            "w25Pct": 77.0,
            "existingVolume": 950,
            "week31Plan": 993,
            "week33Plan": 0,
            "week36Plan": 0,
            "week39Plan": 0
          },
          {
            "hub": "Tambora",
            "destination": "Jembatan Besi",
            "volumePool": 943,
            "rampupTargetPct": 100.0,
            "volumePlan": 943,
            "courierNeeded": 19,
            "courierExisting": 5,
            "courierGap": 14,
            "w24Pct": 92.0,
            "w25Pct": 89.0,
            "existingVolume": 350,
            "week31Plan": 396,
            "week33Plan": 0,
            "week36Plan": 0,
            "week39Plan": 0
          },
          {
            "hub": "Kembangan",
            "destination": "Kembangan Selatan",
            "volumePool": 1396,
            "rampupTargetPct": 55.0,
            "volumePlan": 768,
            "courierNeeded": 15,
            "courierExisting": 12,
            "courierGap": 3,
            "w24Pct": 93.0,
            "w25Pct": 90.0,
            "existingVolume": 766,
            "week31Plan": 768,
            "week33Plan": 0,
            "week36Plan": 0,
            "week39Plan": 0
          },
          {
            "hub": "Kalideres",
            "destination": "Kalideres",
            "volumePool": 2858,
            "rampupTargetPct": 25.0,
            "volumePlan": 715,
            "courierNeeded": 14,
            "courierExisting": 10,
            "courierGap": 4,
            "w24Pct": 76.0,
            "w25Pct": 77.0,
            "existingVolume": 200,
            "week31Plan": 500,
            "week33Plan": 0,
            "week36Plan": 0,
            "week39Plan": 0
          },
          {
            "hub": "Kalideres",
            "destination": "Pegadungan",
            "volumePool": 2718,
            "rampupTargetPct": 25.0,
            "volumePlan": 680,
            "courierNeeded": 14,
            "courierExisting": 12,
            "courierGap": 2,
            "w24Pct": 76.0,
            "w25Pct": 75.0,
            "existingVolume": 200,
            "week31Plan": 680,
            "week33Plan": 0,
            "week36Plan": 0,
            "week39Plan": 0
          },
          {
            "hub": "Tambora",
            "destination": "Kali Anyar",
            "volumePool": 531,
            "rampupTargetPct": 100.0,
            "volumePlan": 531,
            "courierNeeded": 11,
            "courierExisting": 5,
            "courierGap": 6,
            "w24Pct": 89.0,
            "w25Pct": 94.0,
            "existingVolume": 400,
            "week31Plan": 451,
            "week33Plan": 0,
            "week36Plan": 0,
            "week39Plan": 0
          },
          {
            "hub": "Tambora",
            "destination": "Tanah Sereal",
            "volumePool": 518,
            "rampupTargetPct": 100.0,
            "volumePlan": 518,
            "courierNeeded": 10,
            "courierExisting": 4,
            "courierGap": 6,
            "w24Pct": 97.0,
            "w25Pct": 96.0,
            "existingVolume": 500,
            "week31Plan": 518,
            "week33Plan": 0,
            "week36Plan": 0,
            "week39Plan": 0
          },
          {
            "hub": "Tambora",
            "destination": "Krendang",
            "volumePool": 500,
            "rampupTargetPct": 100.0,
            "volumePlan": 500,
            "courierNeeded": 10,
            "courierExisting": 4,
            "courierGap": 6,
            "w24Pct": 82.0,
            "w25Pct": 86.0,
            "existingVolume": 100,
            "week31Plan": 250,
            "week33Plan": 0,
            "week36Plan": 0,
            "week39Plan": 0
          },
          {
            "hub": "Tambora",
            "destination": "Duri Utara",
            "volumePool": 391,
            "rampupTargetPct": 100.0,
            "volumePlan": 391,
            "courierNeeded": 8,
            "courierExisting": 3,
            "courierGap": 5,
            "w24Pct": 87.0,
            "w25Pct": 90.0,
            "existingVolume": 260,
            "week31Plan": 352,
            "week33Plan": 0,
            "week36Plan": 0,
            "week39Plan": 0
          },
          {
            "hub": "Tambora",
            "destination": "Angke",
            "volumePool": 796,
            "rampupTargetPct": 42.0,
            "volumePlan": 334,
            "courierNeeded": 7,
            "courierExisting": 4,
            "courierGap": 3,
            "w24Pct": 75.0,
            "w25Pct": 76.0,
            "existingVolume": 100,
            "week31Plan": 251,
            "week33Plan": 0,
            "week36Plan": 0,
            "week39Plan": 0
          },
          {
            "hub": "Tambora",
            "destination": "Duri Selatan",
            "volumePool": 333,
            "rampupTargetPct": 100.0,
            "volumePlan": 333,
            "courierNeeded": 7,
            "courierExisting": 2,
            "courierGap": 5,
            "w24Pct": 87.0,
            "w25Pct": 85.0,
            "existingVolume": 200,
            "week31Plan": 250,
            "week33Plan": 0,
            "week36Plan": 0,
            "week39Plan": 0
          },
          {
            "hub": "Rawa Buaya",
            "destination": "Kedaung Kali Angke",
            "volumePool": 1048,
            "rampupTargetPct": 30.0,
            "volumePlan": 314,
            "courierNeeded": 6,
            "courierExisting": 5,
            "courierGap": 1,
            "w24Pct": 87.0,
            "w25Pct": 80.0,
            "existingVolume": 300,
            "week31Plan": 314,
            "week33Plan": 0,
            "week36Plan": 0,
            "week39Plan": 0
          },
          {
            "hub": "Tambora",
            "destination": "Roa Malaka",
            "volumePool": 206,
            "rampupTargetPct": 100.0,
            "volumePlan": 206,
            "courierNeeded": 4,
            "courierExisting": 2,
            "courierGap": 2,
            "w24Pct": 42.0,
            "w25Pct": 62.0,
            "existingVolume": 50,
            "week31Plan": 200,
            "week33Plan": 0,
            "week36Plan": 0,
            "week39Plan": 0
          },
          {
            "hub": "Tambora",
            "destination": "Jembatan Lima",
            "volumePool": 641,
            "rampupTargetPct": 30.0,
            "volumePlan": 192,
            "courierNeeded": 4,
            "courierExisting": 3,
            "courierGap": 1,
            "w24Pct": 86.0,
            "w25Pct": 80.0,
            "existingVolume": 100,
            "week31Plan": 192,
            "week33Plan": 0,
            "week36Plan": 0,
            "week39Plan": 0
          },
          {
            "hub": "Tambora",
            "destination": "Pekojan",
            "volumePool": 517,
            "rampupTargetPct": 33.0,
            "volumePlan": 171,
            "courierNeeded": 3,
            "courierExisting": 2,
            "courierGap": 1,
            "w24Pct": 80.0,
            "w25Pct": 88.0,
            "existingVolume": 100,
            "week31Plan": 150,
            "week33Plan": 0,
            "week36Plan": 0,
            "week39Plan": 0
          },
          {
            "hub": "Tambora",
            "destination": "Tambora",
            "volumePool": 395,
            "rampupTargetPct": 30.0,
            "volumePlan": 119,
            "courierNeeded": 2,
            "courierExisting": 3,
            "courierGap": 1,
            "w24Pct": 73.0,
            "w25Pct": 82.0,
            "existingVolume": 100,
            "week31Plan": 119,
            "week33Plan": 0,
            "week36Plan": 0,
            "week39Plan": 0
          }
        ]
      }
    }
  },
  "tabOrder": [
    "churn",
    "ops"
  ],
  "palette": [
    "#c96e35",
    "#8e4e2f",
    "#25685a",
    "#e7b562",
    "#9d7d5b",
    "#5f8f84",
    "#d68f5d"
  ]
};
