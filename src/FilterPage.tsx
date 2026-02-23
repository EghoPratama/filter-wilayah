import { useLoaderData, useSearchParams, type LoaderFunctionArgs } from "react-router-dom";

type Province = {
  id: number;
  name: string;
};

type Regency = {
  id: number;
  name: string;
  province_id: number;
};

type District = {
  id: number;
  name: string;
  regency_id: number;
};

type LoaderData = {
  provinces: Province[];
  regencies: Regency[];
  districts: District[];
  selectedProvince: string | null;
  selectedRegency: string | null;
  selectedDistrict: string | null;
};

// eslint-disable-next-line react-refresh/only-export-components
export async function loader({ request }: LoaderFunctionArgs) {
  const res = await fetch(`${import.meta.env.BASE_URL}data/indonesia_regions.json`);
  const data = await res.json();

  const url = new URL(request.url);

  return {
    ...data,
    selectedProvince: url.searchParams.get("province"),
    selectedRegency: url.searchParams.get("regency"),
    selectedDistrict: url.searchParams.get("district"),
  };
}

export default function FilterPage() {
  const {
    provinces,
    regencies,
    districts,
    selectedProvince,
    selectedRegency,
    selectedDistrict,
  } = useLoaderData() as LoaderData;

  const [searchParams, setSearchParams] = useSearchParams();

  const filteredRegencies = regencies.filter(
    (r) => r.province_id === Number(selectedProvince)
  );

  const filteredDistricts = districts.filter(
    (d) => d.regency_id === Number(selectedRegency)
  );

  const selectedProvinceName =
    provinces.find((p) => p.id === Number(selectedProvince))?.name || "";

  const selectedRegencyName =
    regencies.find((r) => r.id === Number(selectedRegency))?.name || "";

  const selectedDistrictName =
    districts.find((d) => d.id === Number(selectedDistrict))?.name || "";

  function updateParam(key: string, value: string) {
    const newParams = new URLSearchParams(searchParams);

    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }

    // reset dependent
    if (key === "province") {
      newParams.delete("regency");
      newParams.delete("district");
    }

    if (key === "regency") {
      newParams.delete("district");
    }

    setSearchParams(newParams);
  }

  function resetFilter() {
    setSearchParams({});
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="w-96 border-r border-r-gray-300 px-8 py-10 space-y-8">
        <h2 className="text-lg font-semibold text-gray-800">
          Frontend Assessment
        </h2>

        <div>
          <label className="block text-sm mb-2">Provinsi</label>
          <select
            name="province"
            value={selectedProvince || ""}
            onChange={(e) => updateParam("province", e.target.value)}
            className="w-full border rounded-lg p-2"
          >
            <option value="">Pilih Provinsi</option>
            {provinces.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm mb-2">Kota / Kabupaten</label>
          <select
            name="regency"
            value={selectedRegency || ""}
            disabled={!selectedProvince}
            onChange={(e) => updateParam("regency", e.target.value)}
            className="w-full border rounded-lg p-2 disabled:bg-gray-100"
          >
            <option value="">Pilih Kota/Kabupaten</option>
            {filteredRegencies.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm mb-2">Kecamatan</label>
          <select
            name="district"
            value={selectedDistrict || ""}
            disabled={!selectedRegency}
            onChange={(e) => updateParam("district", e.target.value)}
            className="w-full border rounded-lg p-2 disabled:bg-gray-100 cursor-pointer"
          >
            <option value="">Pilih Kecamatan</option>
            {filteredDistricts.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={resetFilter}
          className="w-full border border-blue-500 text-blue-500 rounded-lg p-2 hover:bg-blue-50 cursor-pointer"
        >
          Reset
        </button>
      </aside>

      <main className="flex-1">
        <nav className="breadcrumb text-sm mb-8 px-16 py-10 border-b border-b-gray-300 bg-white">
          <ol className="flex items-center gap-2">
            <li className="text-gray-500">Indonesia</li>

            {selectedProvinceName && (
              <>
                <span className="text-gray-400">/</span>
                <li
                  className={
                    !selectedRegencyName
                      ? "text-blue-600 font-medium"
                      : "text-gray-500"
                  }
                >
                  {selectedProvinceName}
                </li>
              </>
            )}

            {selectedRegencyName && (
              <>
                <span className="text-gray-400">/</span>
                <li
                  className={
                    !selectedDistrictName
                      ? "text-blue-600 font-medium"
                      : "text-gray-500"
                  }
                >
                  {selectedRegencyName}
                </li>
              </>
            )}

            {selectedDistrictName && (
              <>
                <span className="text-gray-400">/</span>
                <li className="text-blue-600 font-medium">
                  {selectedDistrictName}
                </li>
              </>
            )}
          </ol>
        </nav>

        <div className="space-y-10 text-center">
          {selectedProvinceName && (
            <div className="flex flex-col">
              <p className="text-xs text-gray-400">Provinsi</p>
              <h1 className="text-5xl font-bold">{selectedProvinceName}</h1>
            </div>
          )}

          {selectedRegencyName && (
            <div className="flex flex-col">
              <p className="text-xs text-gray-400">Kota / Kabupaten</p>
              <h2 className="text-4xl font-semibold">{selectedRegencyName}</h2>
            </div>
          )}

          {selectedDistrictName && (
            <div className="flex flex-col">
              <p className="text-xs text-gray-400">Kecamatan</p>
              <h3 className="text-3xl font-medium">{selectedDistrictName}</h3>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}