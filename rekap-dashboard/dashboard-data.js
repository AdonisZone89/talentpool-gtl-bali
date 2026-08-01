window.DASHBOARD_DATA = {
  "source": {
    "sheet_url": "https://bytedance.larkoffice.com/wiki/PlPaw3UUCiOYF2koSd2cCADKnDc?sheet=ofkQKZ",
    "sheet_id": "ofkQKZ",
    "sheet_name": "Churn Reason"
  },
  "fetchedAt": 1785597850,
  "headers": [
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
  "detectedStructure": "Sparse categorical sheet with numbered rows, reason labels, and optional detail reasons.",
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
  "summary": {
    "coverage": 48.6,
    "total": 370,
    "withReason": 180,
    "withoutReason": 190,
    "detailFilled": 32,
    "topReason": "Waiting Confirmation",
    "topReasonCount": 83,
    "topReasonShare": 46.1
  },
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
  "reasons": [
    {
      "name": "Waiting Confirmation",
      "count": 83,
      "share": 46.1,
      "topDetail": "Tanpa detail",
      "topDetailCount": 48
    },
    {
      "name": "Fraud",
      "count": 63,
      "share": 35.0,
      "topDetail": "Tanpa detail",
      "topDetailCount": 40
    },
    {
      "name": "Found Another Job",
      "count": 15,
      "share": 8.3,
      "topDetail": "MENDAPATKAN PEKERJAAN BARU",
      "topDetailCount": 7
    },
    {
      "name": "Personal Reasons",
      "count": 9,
      "share": 5.0,
      "topDetail": "Tanpa detail",
      "topDetailCount": 5
    },
    {
      "name": "Compensation not Sufficient",
      "count": 6,
      "share": 3.3,
      "topDetail": "PENDAPATAN TIDAK SESUAI",
      "topDetailCount": 2
    },
    {
      "name": "On Checking",
      "count": 2,
      "share": 1.1,
      "topDetail": "Tanpa detail",
      "topDetailCount": 2
    },
    {
      "name": "Difficult Delivery Area",
      "count": 2,
      "share": 1.1,
      "topDetail": "TIDAK MAU PINDAH SUB DISTRICT",
      "topDetailCount": 1
    }
  ],
  "details": [
    {
      "name": "MENDAPATKAN PEKERJAAN BARU",
      "count": 7,
      "share": 21.9
    },
    {
      "name": "MENDAPAT PEKERJAAN BARU",
      "count": 6,
      "share": 18.8
    },
    {
      "name": "FRAUD COD",
      "count": 4,
      "share": 12.5
    },
    {
      "name": "PENDAPATAN TIDAK SESUAI",
      "count": 4,
      "share": 12.5
    },
    {
      "name": "BALIK KE OJOL",
      "count": 2,
      "share": 6.2
    },
    {
      "name": "MASALAH KESEHATAN",
      "count": 1,
      "share": 3.1
    },
    {
      "name": "DAPAT PAKETNYAA SEDIKIT",
      "count": 1,
      "share": 3.1
    },
    {
      "name": "INGINNYA MASUK SORE",
      "count": 1,
      "share": 3.1
    },
    {
      "name": "MASALAH KENDARAAN",
      "count": 1,
      "share": 3.1
    },
    {
      "name": "TIDAK MAU PINDAH SUB DISTRICT",
      "count": 1,
      "share": 3.1
    },
    {
      "name": "KENDARAAN TIDAK SUPPORT",
      "count": 1,
      "share": 3.1
    },
    {
      "name": "TIDAK SETOR COD",
      "count": 1,
      "share": 3.1
    },
    {
      "name": "AREA TIDAK COCOK",
      "count": 1,
      "share": 3.1
    },
    {
      "name": "BELUM SETOR COD",
      "count": 1,
      "share": 3.1
    }
  ],
  "completion": [
    {
      "label": "Sudah terisi",
      "value": 180
    },
    {
      "label": "Belum terisi",
      "value": 190
    }
  ],
  "reasonDetailMatrix": [
    {
      "reason": "Waiting Confirmation",
      "total": 83,
      "topDetail": "Tanpa detail",
      "topDetailCount": 48,
      "share": 46.1
    },
    {
      "reason": "Fraud",
      "total": 63,
      "topDetail": "Tanpa detail",
      "topDetailCount": 40,
      "share": 35.0
    },
    {
      "reason": "Found Another Job",
      "total": 15,
      "topDetail": "MENDAPATKAN PEKERJAAN BARU",
      "topDetailCount": 7,
      "share": 8.3
    },
    {
      "reason": "Personal Reasons",
      "total": 9,
      "topDetail": "Tanpa detail",
      "topDetailCount": 5,
      "share": 5.0
    },
    {
      "reason": "Compensation not Sufficient",
      "total": 6,
      "topDetail": "PENDAPATAN TIDAK SESUAI",
      "topDetailCount": 2,
      "share": 3.3
    },
    {
      "reason": "On Checking",
      "total": 2,
      "topDetail": "Tanpa detail",
      "topDetailCount": 2,
      "share": 1.1
    },
    {
      "reason": "Difficult Delivery Area",
      "total": 2,
      "topDetail": "TIDAK MAU PINDAH SUB DISTRICT",
      "topDetailCount": 1,
      "share": 1.1
    }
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
    },
    {
      "no": 247,
      "reason": "Fraud",
      "detail": "Tanpa detail",
      "sheetRow": 249
    },
    {
      "no": 249,
      "reason": "Fraud",
      "detail": "Tanpa detail",
      "sheetRow": 251
    },
    {
      "no": 250,
      "reason": "Fraud",
      "detail": "Tanpa detail",
      "sheetRow": 252
    },
    {
      "no": 252,
      "reason": "Waiting Confirmation",
      "detail": "Tanpa detail",
      "sheetRow": 254
    },
    {
      "no": 254,
      "reason": "Found Another Job",
      "detail": "MENDAPAT PEKERJAAN BARU",
      "sheetRow": 256
    },
    {
      "no": 256,
      "reason": "Waiting Confirmation",
      "detail": "Tanpa detail",
      "sheetRow": 258
    },
    {
      "no": 257,
      "reason": "Waiting Confirmation",
      "detail": "Tanpa detail",
      "sheetRow": 259
    },
    {
      "no": 258,
      "reason": "Personal Reasons",
      "detail": "INGINNYA MASUK SORE",
      "sheetRow": 260
    },
    {
      "no": 259,
      "reason": "Waiting Confirmation",
      "detail": "Tanpa detail",
      "sheetRow": 261
    },
    {
      "no": 260,
      "reason": "Found Another Job",
      "detail": "MENDAPAT PEKERJAAN BARU",
      "sheetRow": 262
    },
    {
      "no": 261,
      "reason": "Found Another Job",
      "detail": "MENDAPATKAN PEKERJAAN BARU",
      "sheetRow": 263
    },
    {
      "no": 262,
      "reason": "Personal Reasons",
      "detail": "MASALAH KENDARAAN",
      "sheetRow": 264
    },
    {
      "no": 263,
      "reason": "Waiting Confirmation",
      "detail": "Tanpa detail",
      "sheetRow": 265
    },
    {
      "no": 264,
      "reason": "Waiting Confirmation",
      "detail": "Tanpa detail",
      "sheetRow": 266
    },
    {
      "no": 265,
      "reason": "Waiting Confirmation",
      "detail": "Tanpa detail",
      "sheetRow": 267
    },
    {
      "no": 266,
      "reason": "Waiting Confirmation",
      "detail": "Tanpa detail",
      "sheetRow": 268
    },
    {
      "no": 267,
      "reason": "Waiting Confirmation",
      "detail": "Tanpa detail",
      "sheetRow": 269
    },
    {
      "no": 268,
      "reason": "Waiting Confirmation",
      "detail": "Tanpa detail",
      "sheetRow": 270
    },
    {
      "no": 269,
      "reason": "Waiting Confirmation",
      "detail": "Tanpa detail",
      "sheetRow": 271
    },
    {
      "no": 270,
      "reason": "Waiting Confirmation",
      "detail": "Tanpa detail",
      "sheetRow": 272
    },
    {
      "no": 271,
      "reason": "Difficult Delivery Area",
      "detail": "TIDAK MAU PINDAH SUB DISTRICT",
      "sheetRow": 273
    },
    {
      "no": 273,
      "reason": "Waiting Confirmation",
      "detail": "Tanpa detail",
      "sheetRow": 275
    },
    {
      "no": 274,
      "reason": "Waiting Confirmation",
      "detail": "Tanpa detail",
      "sheetRow": 276
    },
    {
      "no": 275,
      "reason": "Found Another Job",
      "detail": "MENDAPATKAN PEKERJAAN BARU",
      "sheetRow": 277
    },
    {
      "no": 276,
      "reason": "Waiting Confirmation",
      "detail": "Tanpa detail",
      "sheetRow": 278
    },
    {
      "no": 277,
      "reason": "Fraud",
      "detail": "Tanpa detail",
      "sheetRow": 279
    },
    {
      "no": 278,
      "reason": "Fraud",
      "detail": "Tanpa detail",
      "sheetRow": 280
    },
    {
      "no": 279,
      "reason": "Fraud",
      "detail": "Tanpa detail",
      "sheetRow": 281
    },
    {
      "no": 280,
      "reason": "Waiting Confirmation",
      "detail": "Tanpa detail",
      "sheetRow": 282
    },
    {
      "no": 281,
      "reason": "Waiting Confirmation",
      "detail": "Tanpa detail",
      "sheetRow": 283
    },
    {
      "no": 282,
      "reason": "Waiting Confirmation",
      "detail": "Tanpa detail",
      "sheetRow": 284
    },
    {
      "no": 283,
      "reason": "Personal Reasons",
      "detail": "Tanpa detail",
      "sheetRow": 285
    },
    {
      "no": 285,
      "reason": "Waiting Confirmation",
      "detail": "Tanpa detail",
      "sheetRow": 287
    },
    {
      "no": 286,
      "reason": "Waiting Confirmation",
      "detail": "Tanpa detail",
      "sheetRow": 288
    },
    {
      "no": 287,
      "reason": "Waiting Confirmation",
      "detail": "Tanpa detail",
      "sheetRow": 289
    },
    {
      "no": 288,
      "reason": "Personal Reasons",
      "detail": "Tanpa detail",
      "sheetRow": 290
    },
    {
      "no": 289,
      "reason": "Personal Reasons",
      "detail": "Tanpa detail",
      "sheetRow": 291
    },
    {
      "no": 290,
      "reason": "Waiting Confirmation",
      "detail": "Tanpa detail",
      "sheetRow": 292
    },
    {
      "no": 291,
      "reason": "Personal Reasons",
      "detail": "KENDARAAN TIDAK SUPPORT",
      "sheetRow": 293
    },
    {
      "no": 292,
      "reason": "Waiting Confirmation",
      "detail": "Tanpa detail",
      "sheetRow": 294
    }
  ],
  "tablePreview": [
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
};
