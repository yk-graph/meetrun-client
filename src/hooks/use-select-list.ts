import * as React from 'react'

import { SelectOptionType } from '@/types'
import { Age, Category, Gender, Job, UserRole } from '@prisma/client'

import { AGE, GENDER, JOB, PROGRAM_CATEGORY, ROLE } from '@/constants'
import CityData from '@/data/city.json'
import CompanyData from '@/data/company.json'
import LineData from '@/data/line.json'
import PrefectureData from '@/data/prefecture.json'
import StationData from '@/data/station.json'

export function useSelectList() {
  const displayPrefectureList: SelectOptionType[] = React.useMemo(() => {
    return PrefectureData.map((prefecture) => ({
      label: prefecture.name,
      value: prefecture.code.toString(),
    }))
  }, [])

  const displayCityList = React.useCallback((prefectureCode: string): SelectOptionType[] => {
    return CityData.filter((city) => city.prefectureCode.toString() === prefectureCode).map((item) => ({
      label: item.name,
      value: item.code.toString(),
    }))
  }, [])

  const displayCompanyList = React.useCallback((prefectureCode: string): SelectOptionType[] => {
    return CompanyData.filter((company) => company.prefectureCodes.includes(Number(prefectureCode))).map((item) => ({
      label: item.name,
      value: item.id.toString(),
    }))
  }, [])

  const displayLineList = React.useCallback((prefectureCode: string, companyCode: string): SelectOptionType[] => {
    return LineData.filter(
      (line) => line.companyCode === Number(companyCode) && line.prefectureCodes.includes(Number(prefectureCode)),
    ).map((item) => ({
      label: item.name,
      value: item.id.toString(),
    }))
  }, [])

  const displayStationList = React.useCallback((lineCode: string): SelectOptionType[] => {
    return StationData.filter((station) => station.lineCode === Number(lineCode)).map((item) => ({
      label: item.name,
      value: item.id.toString(),
    }))
  }, [])

  const displayCategoryList = React.useMemo(() => {
    return Object.entries(PROGRAM_CATEGORY).map(([key, value]) => ({
      label: value,
      value: key as Category,
    }))
  }, [])

  const displayUserRoleList = React.useMemo(() => {
    return Object.entries(ROLE).map(([key, value]) => ({
      label: value,
      value: key as UserRole,
    }))
  }, [])

  const displayGenderList = React.useMemo(() => {
    return Object.entries(GENDER).map(([key, value]) => ({
      label: value,
      value: key as Gender,
    }))
  }, [])

  const displayAgeList = React.useMemo(() => {
    return Object.entries(AGE).map(([key, value]) => ({
      label: value,
      value: key as Age,
    }))
  }, [])

  const displayJobList = React.useMemo(() => {
    return Object.entries(JOB).map(([key, value]) => ({
      label: value,
      value: key as Job,
    }))
  }, [])

  return {
    displayPrefectureList,
    displayCityList,
    displayCompanyList,
    displayLineList,
    displayStationList,
    displayCategoryList,
    displayUserRoleList,
    displayGenderList,
    displayAgeList,
    displayJobList,
  }
}
