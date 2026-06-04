import { spawn, put, debounce, takeLatest, retry } from 'redux-saga/effects';
import {
  changeSearch,
  requestSearch,
  requestSearchFailed,
  requestSearchSuccess
} from '../SearchSlice';
import { searchSkills } from '../../api';

function* watchChangeSearchSaga() {
  yield debounce(100, filterChangeSearchAction, handleChangeSearchSaga);
};

function filterChangeSearchAction({ type, payload }) {
  return type === changeSearch.type && payload.trim() !== '';
};

function* handleChangeSearchSaga(action) {
  yield put(requestSearch(action.payload));
};

function* watchSearchSkillsSaga() {
  yield takeLatest(requestSearch.type, handleSearchSkillsSaga);
};

function* handleSearchSkillsSaga(action) {
  try {
    const retryCount = 3;
    const retryDelay = 1000;
    const data = yield retry(
      retryCount,
      retryDelay,
      searchSkills,
      action.payload
    );
    yield put(requestSearchSuccess(data));
  } catch (error) {
    yield put(requestSearchFailed(error.message));
  };
};

export default function* saga() {
  yield spawn(watchChangeSearchSaga);
  yield spawn(watchSearchSkillsSaga);
};
