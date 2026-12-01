"use client"

import { useDispatch, useSelector, useStore } from "react-redux"
import type {
  AppDispatch,
  AppStore,
  RootState,
} from "@trungpq15/lumora-core-web/shared/store/makeStore"

export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()
export const useAppStore = useStore.withTypes<AppStore>()
