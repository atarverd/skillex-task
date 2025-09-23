import { useSelector, useDispatch } from "react-redux";
import {
  setFactorial,
  setCombinationsCache,
} from "../redux/store/global.slice";

export const useCalculateCombinations = () => {
  const cache = useSelector((state) => state.globalSlice.factorialCache);
  const combinationsCache = useSelector(
    (state) => state.globalSlice.combinationsCache,
  );

  const systemType = useSelector((state) => state.globalSlice.systemType);

  const dispatch = useDispatch();

  const factorial = (n) => {
    if (n === 0 || n === 1) return 1;
    if (cache[n]) {
      // console.log('took from cache', n)
      return cache[n];
    } else {
      // console.log('no cache', n)
    }

    const result = n * factorial(n - 1);
    dispatch(setFactorial({ n, value: result }));
    return result;
  };

  const combinationsCount = (n, k) => {
    const numberN = Number(n);
    const numberK = Number(k);
    if (numberK > numberN) return 0;

    const combKey = `${n}/${k}`;
    if (combinationsCache[combKey]) {
      console.log("count from cache");
      return combinationsCache[combKey];
    }

    const combCount =
      factorial(numberN) / (factorial(numberK) * factorial(numberN - numberK));

    dispatch(setCombinationsCache({ key: combKey, value: combCount }));
    return combCount;
  };

  const generateCombinations = (indexArr, size) => {
    console.log({ indexArr });
    const result = [];
    const temp = [];

    const back = (temp, index) => {
      if (temp.length == size) {
        result.push([...temp]);
        return;
      }

      for (let i = index; i < indexArr.length; i++) {
        temp.push(indexArr[i]);
        back(temp, i + 1);
        temp.pop();
      }
    };

    back(temp, 0);
    return result;
  };

  const getIndexCombinations = () => {
    const [k, n] = systemType.value.split("/");
    const arr = Array.from({ length: Number(n) }, (_, i) => i);
    return generateCombinations(arr, Number(k));
  };

  return { combinationsCount, getIndexCombinations };
};
